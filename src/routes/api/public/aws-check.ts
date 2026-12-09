// TEMPORARY diagnostic for the AWS migration; remove after checking.
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/public/aws-check')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (new URL(request.url).searchParams.get('k') !== 'bk-mig-7Q2') {
          return new Response('Not found', { status: 404 })
        }
        const out: Record<string, string> = {
          region: process.env.APP_AWS_REGION ?? '(unset)',
          hasAwsCreds: String(Boolean(process.env.AWS_ACCESS_KEY_ID || process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI)),
          hasSupabaseUrl: String(Boolean(process.env.SUPABASE_URL)),
          hasServiceKey: String(Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)),
          bucket: process.env.TRANSCRIBE_BUCKET ?? '(unset)',
        }
        try {
          const { generateText } = await import('@/lib/aws.server')
          out.bedrock = 'ok: ' + (await generateText('Reply with one word.', 'Say ready')).slice(0, 20)
        } catch (error) {
          const e = error as Error & { kind?: string }
          out.bedrock = `error ${e.name} ${e.kind ?? ''}: ${String(e.message).slice(0, 300)}`
        }
        return Response.json(out)
      },
    },
  },
})
