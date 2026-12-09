import * as React from 'react'
import { render } from '@react-email/render'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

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

        const element = React.createElement(template.component, parsed.data)
        const html = await render(element)
        const text = await render(element, { plainText: true })
        const subject =
          typeof template.subject === 'function' ? template.subject(parsed.data) : template.subject

        // Server-only module, loaded inside the handler so AWS code never reaches the browser.
        const { sendEmail } = await import('@/lib/aws.server')
        const sent = await sendEmail({
          to: template.to || 'info@bookista.sa',
          replyTo: parsed.data.email,
          subject,
          html,
          text,
        })
        if (!sent) {
          return Response.json({ error: 'Failed to send' }, { status: 500, headers: corsHeaders })
        }

        return Response.json({ success: true }, { headers: corsHeaders })
      },
    },
  },
})
