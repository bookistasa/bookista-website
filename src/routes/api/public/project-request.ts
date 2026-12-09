import * as React from 'react'
import { render } from '@react-email/render'
import { createClient } from '@supabase/supabase-js'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'Bookista'
const SENDER_DOMAIN = 'notify.bookista.sa'
const FROM_DOMAIN = 'notify.bookista.sa'

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  number: z.string().trim().min(3).max(30),
  company: z.string().trim().min(1).max(150),
  jobTitle: z.string().trim().max(150).optional().default(''),
  service: z.string().trim().min(1).max(100),
  brief: z.string().trim().min(1).max(5000),
})

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
}

export const Route = createFileRoute('/api/public/project-request')({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: corsHeaders }),
      POST: async ({ request }) => {
        const supabaseUrl = process.env.SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !supabaseServiceKey) {
          return Response.json({ error: 'Server configuration error' }, { status: 500, headers: corsHeaders })
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return Response.json({ error: 'Invalid JSON' }, { status: 400, headers: corsHeaders })
        }

        const parsed = schema.safeParse(body)
        if (!parsed.success) {
          return Response.json({ error: 'Invalid input', issues: parsed.error.issues }, { status: 400, headers: corsHeaders })
        }

        const template = TEMPLATES['project-request']
        if (!template) {
          return Response.json({ error: 'Template not found' }, { status: 500, headers: corsHeaders })
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey)
        const messageId = crypto.randomUUID()
        const recipient = template.to || 'info@bookista.sa'

        const element = React.createElement(template.component, parsed.data)
        const html = await render(element)
        const text = await render(element, { plainText: true })
        const subject =
          typeof template.subject === 'function' ? template.subject(parsed.data) : template.subject

        // Ensure an unsubscribe token exists for the recipient (required by email API)
        let unsubscribeToken: string | null = null
        const { data: existingTok } = await supabase
          .from('email_unsubscribe_tokens')
          .select('token')
          .eq('email', recipient)
          .maybeSingle()
        if (existingTok?.token) {
          unsubscribeToken = existingTok.token
        } else {
          const newToken = crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '')
          const { data: inserted } = await supabase
            .from('email_unsubscribe_tokens')
            .insert({ email: recipient, token: newToken })
            .select('token')
            .single()
          unsubscribeToken = inserted?.token ?? newToken
        }

        await supabase.from('email_send_log').insert({
          message_id: messageId,
          template_name: 'project-request',
          recipient_email: recipient,
          status: 'pending',
        })

        const { error: enqueueError } = await supabase.rpc('enqueue_email', {
          queue_name: 'transactional_emails',
          payload: {
            message_id: messageId,
            to: recipient,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            reply_to: parsed.data.email,
            sender_domain: SENDER_DOMAIN,
            subject,
            html,
            text,
            purpose: 'transactional',
            label: 'project-request',
            idempotency_key: messageId,
            unsubscribe_token: unsubscribeToken,
            queued_at: new Date().toISOString(),
          },
        })

        if (enqueueError) {
          console.error('Failed to enqueue project-request email', enqueueError)
          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: 'project-request',
            recipient_email: recipient,
            status: 'failed',
            error_message: 'enqueue failed',
          })
          return Response.json({ error: 'Failed to send' }, { status: 500, headers: corsHeaders })
        }

        return Response.json({ success: true }, { headers: corsHeaders })
      },
    },
  },
})
