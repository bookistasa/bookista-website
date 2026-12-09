import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  number?: string
  company?: string
  jobTitle?: string
  service?: string
  brief?: string
}

const Email = ({
  name = '',
  email = '',
  number = '',
  company = '',
  jobTitle = '',
  service = '',
  brief = '',
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New project request from {name || 'a visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New project request</Heading>
        <Text style={subtle}>Submitted via bookista.sa</Text>
        <Hr style={hr} />
        <Section>
          <Row label="Name" value={name} />
          <Row label="Email" value={email} />
          <Row label="Number" value={number} />
          <Row label="Company" value={company} />
          <Row label="Job title" value={jobTitle} />
          <Row label="Service" value={service} />
        </Section>
        <Hr style={hr} />
        <Heading as="h2" style={h2}>Brief</Heading>
        <Text style={briefStyle}>{brief}</Text>
      </Container>
    </Body>
  </Html>
)

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Text style={rowStyle}>
      <strong style={{ color: '#111' }}>{label}: </strong>
      <span style={{ color: '#333' }}>{value || '-'}</span>
    </Text>
  )
}

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `New project request${data.name ? ` - ${data.name}` : ''}${data.company ? ` (${data.company})` : ''}`,
  displayName: 'Project Request',
  to: 'info@bookista.sa',
  previewData: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    number: '+966 555 000 111',
    company: 'Acme Co',
    service: 'Event Media',
    brief: 'We are planning a launch event in Riyadh and need full coverage.',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
}
const container = { padding: '32px 28px', maxWidth: '600px' }
const h1 = { fontSize: '24px', color: '#111', margin: '0 0 4px' }
const h2 = { fontSize: '16px', color: '#111', margin: '20px 0 8px' }
const subtle = { fontSize: '12px', color: '#666', margin: '0 0 12px' }
const hr = { borderColor: '#eee', margin: '16px 0' }
const rowStyle = { fontSize: '14px', margin: '6px 0', lineHeight: '1.5' }
const briefStyle = {
  fontSize: '14px',
  color: '#333',
  lineHeight: '1.6',
  whiteSpace: 'pre-wrap' as const,
}
