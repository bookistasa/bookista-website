// AWS services used by the site's server code: AI text (Bedrock), speech to text
// (Transcribe) and email (SES). Credentials come from the hosting role (Amplify
// compute role), so no keys live in the code or env.
import { BedrockRuntimeClient, ConverseCommand } from '@aws-sdk/client-bedrock-runtime'
import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2'
import {
  DeleteTranscriptionJobCommand,
  GetTranscriptionJobCommand,
  StartTranscriptionJobCommand,
  TranscribeClient,
  type MediaFormat,
} from '@aws-sdk/client-transcribe'

const REGION = process.env.APP_AWS_REGION || 'eu-west-3'

// Claude on Bedrock through the EU cross-region inference profile.
const BEDROCK_MODEL_ID = process.env.BEDROCK_MODEL_ID || 'eu.anthropic.claude-sonnet-4-5-20250929-v1:0'
const TRANSCRIBE_BUCKET = process.env.TRANSCRIBE_BUCKET || ''
export const MAIL_FROM = process.env.MAIL_FROM || 'Bookista <noreply@notify.bookista.sa>'

let bedrock: BedrockRuntimeClient | undefined
let transcribe: TranscribeClient | undefined
let s3: S3Client | undefined
let ses: SESv2Client | undefined

export class AwsAiError extends Error {
  constructor(
    message: string,
    public readonly kind: 'busy' | 'failed',
  ) {
    super(message)
  }
}

function isThrottle(error: unknown): boolean {
  const name = (error as { name?: string })?.name ?? ''
  return name === 'ThrottlingException' || name === 'ServiceQuotaExceededException' || name === 'TooManyRequestsException'
}

/** One-shot text generation with a system prompt. */
export async function generateText(system: string, input: string): Promise<string> {
  bedrock ??= new BedrockRuntimeClient({ region: REGION })
  try {
    const result = await bedrock.send(
      new ConverseCommand({
        modelId: BEDROCK_MODEL_ID,
        system: [{ text: system }],
        messages: [{ role: 'user', content: [{ text: input }] }],
        inferenceConfig: { maxTokens: 800, temperature: 0.4 },
      }),
    )
    const parts = result.output?.message?.content ?? []
    return parts
      .map((part) => ('text' in part && typeof part.text === 'string' ? part.text : ''))
      .join('')
      .trim()
  } catch (error) {
    throw new AwsAiError(String((error as Error)?.message ?? error), isThrottle(error) ? 'busy' : 'failed')
  }
}

function mediaFormatFor(type: string): MediaFormat | undefined {
  const t = type.toLowerCase()
  if (t.includes('webm')) return 'webm'
  if (t.includes('ogg')) return 'ogg'
  if (t.includes('mp4') || t.includes('m4a') || t.includes('aac')) return 'mp4'
  if (t.includes('mpeg') || t.includes('mp3')) return 'mp3'
  if (t.includes('wav')) return 'wav'
  if (t.includes('flac')) return 'flac'
  return undefined
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Speech to text with Amazon Transcribe. Arabic and English are detected
 * automatically. Gives up after `budgetMs` so the request stays inside the
 * hosting time limit; the visitor can then type instead.
 */
export async function transcribeAudioFile(file: Blob, budgetMs = 24000): Promise<string> {
  if (!TRANSCRIBE_BUCKET) throw new AwsAiError('TRANSCRIBE_BUCKET is not set', 'failed')
  const format = mediaFormatFor(file.type)
  if (!format) throw new AwsAiError(`Unsupported audio type ${file.type}`, 'failed')

  transcribe ??= new TranscribeClient({ region: REGION })
  s3 ??= new S3Client({ region: REGION })

  const jobName = `feedback-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`
  const key = `transcribe/${jobName}.${format}`
  const started = Date.now()

  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: TRANSCRIBE_BUCKET,
        Key: key,
        Body: new Uint8Array(await file.arrayBuffer()),
        ContentType: file.type,
      }),
    )
    await transcribe.send(
      new StartTranscriptionJobCommand({
        TranscriptionJobName: jobName,
        Media: { MediaFileUri: `s3://${TRANSCRIBE_BUCKET}/${key}` },
        MediaFormat: format,
        IdentifyLanguage: true,
        LanguageOptions: ['ar-SA', 'ar-AE', 'en-US'],
      }),
    )

    while (Date.now() - started < budgetMs) {
      await sleep(1200)
      const { TranscriptionJob: job } = await transcribe.send(
        new GetTranscriptionJobCommand({ TranscriptionJobName: jobName }),
      )
      const status = job?.TranscriptionJobStatus
      if (status === 'FAILED') throw new AwsAiError(job?.FailureReason ?? 'Transcription failed', 'failed')
      if (status === 'COMPLETED' && job?.Transcript?.TranscriptFileUri) {
        const response = await fetch(job.Transcript.TranscriptFileUri)
        const json = (await response.json()) as { results?: { transcripts?: { transcript?: string }[] } }
        return (json.results?.transcripts ?? []).map((item) => item.transcript ?? '').join(' ').trim()
      }
    }
    throw new AwsAiError('Transcription took too long', 'busy')
  } catch (error) {
    if (error instanceof AwsAiError) throw error
    throw new AwsAiError(String((error as Error)?.message ?? error), isThrottle(error) ? 'busy' : 'failed')
  } finally {
    // Clean up in the background; failures here never affect the visitor.
    void s3.send(new DeleteObjectCommand({ Bucket: TRANSCRIBE_BUCKET, Key: key })).catch(() => {})
    void transcribe.send(new DeleteTranscriptionJobCommand({ TranscriptionJobName: jobName })).catch(() => {})
  }
}

export type OutgoingEmail = {
  to: string
  subject: string
  html: string
  text: string
  replyTo?: string
}

/** Sends one email through Amazon SES. Returns false (and logs) on failure. */
export async function sendEmail(email: OutgoingEmail): Promise<boolean> {
  ses ??= new SESv2Client({ region: REGION })
  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: MAIL_FROM,
        Destination: { ToAddresses: [email.to] },
        ReplyToAddresses: email.replyTo ? [email.replyTo] : undefined,
        Content: {
          Simple: {
            Subject: { Data: email.subject, Charset: 'UTF-8' },
            Body: {
              Html: { Data: email.html, Charset: 'UTF-8' },
              Text: { Data: email.text, Charset: 'UTF-8' },
            },
          },
        },
      }),
    )
    return true
  } catch (error) {
    console.error('[email] SES send failed', (error as Error)?.name, (error as Error)?.message)
    return false
  }
}
