import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { COMMENT_MAX, feedbackSchema } from '@/lib/feedback-schema'

// About two minutes of compressed speech from a phone or laptop microphone.
const MAX_AUDIO_BYTES = 6 * 1024 * 1024

export const transcribeFeedback = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => {
    if (!(data instanceof FormData)) throw new Error('Expected form data')
    const audio = data.get('audio')
    if (!(audio instanceof Blob) || audio.size === 0) throw new Error('Missing audio')
    if (audio.size > MAX_AUDIO_BYTES) throw new Error('Audio too long')
    if (!audio.type.startsWith('audio/') && !audio.type.startsWith('video/')) throw new Error('Unsupported audio')
    return { audio }
  })
  .handler(async ({ data }) => {
    const { transcribeFeedbackAudio } = await import('./feedback.server')
    return transcribeFeedbackAudio(data.audio)
  })

export const polishFeedback = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) =>
    z.object({ text: z.string().trim().min(1).max(COMMENT_MAX) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { polishFeedbackText } = await import('./feedback.server')
    return polishFeedbackText(data.text)
  })

export const submitFeedback = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => feedbackSchema.parse(data))
  .handler(async ({ data }) => {
    const { saveFeedback } = await import('./feedback.server')
    return saveFeedback(data)
  })
