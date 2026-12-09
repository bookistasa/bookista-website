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

interface Referral {
  name?: string
  company?: string
  contact?: string
}

interface Props {
  project?: string
  clientCompany?: string
  score?: number
  commentFinal?: string
  commentOriginal?: string
  usedAiPolish?: boolean
  usedVoice?: boolean
  quotePermission?: string
  contactName?: string
  contactTitle?: string
  upcomingProjects?: string
  referrals?: Referral[]
  mayMentionName?: boolean
  language?: string
}

const PERMISSION_LABELS: Record<string, string> = {
  yes: 'Yes, with name, title and company',
  yes_anonymous: 'Yes, without their name',
  no: 'No',
}

const Email = ({
  project = '',
  clientCompany = '',
  score,
  commentFinal = '',
  commentOriginal = '',
  usedAiPolish = false,
  usedVoice = false,
  quotePermission = '',
  contactName = '',
  contactTitle = '',
  upcomingProjects = '',
  referrals = [],
  mayMentionName = false,
  language = 'en',
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>
      {`Client feedback: ${typeof score === 'number' ? `${score}/10` : 'new response'}${clientCompany ? ` from ${clientCompany}` : ''}`}
    </Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New client feedback</Heading>
        <Text style={subtle}>Submitted via bookista.sa/feedback</Text>
        <Hr style={hr} />
        <Section>
          <Row label="Project" value={project} />
          <Row label="Client company" value={clientCompany} />
          <Row label="Score" value={typeof score === 'number' ? `${score} / 10` : ''} />
          <Row label="Language" value={language === 'ar' ? 'Arabic' : 'English'} />
        </Section>
        <Hr style={hr} />
        <Heading as="h2" style={h2}>What difference did Bookista make?</Heading>
        <Text style={long}>{commentFinal || '-'}</Text>
        {usedAiPolish && commentOriginal && commentOriginal !== commentFinal ? (
          <>
            <Heading as="h2" style={h2}>Their original words (before polish)</Heading>
            <Text style={long}>{commentOriginal}</Text>
          </>
        ) : null}
        <Row label="Used voice" value={usedVoice ? 'Yes' : 'No'} />
        <Row label="Used polish" value={usedAiPolish ? 'Yes' : 'No'} />
        <Hr style={hr} />
        <Section>
          <Row label="Permission to share" value={PERMISSION_LABELS[quotePermission] ?? quotePermission} />
          <Row label="Name" value={contactName} />
          <Row label="Job title" value={contactTitle} />
        </Section>
        <Hr style={hr} />
        <Heading as="h2" style={h2}>Coming up next</Heading>
        <Text style={long}>{upcomingProjects || '-'}</Text>
        <Hr style={hr} />
        <Heading as="h2" style={h2}>Referrals</Heading>
        {referrals.length === 0 ? (
          <Text style={long}>-</Text>
        ) : (
          <>
            {referrals.map((r, i) => (
              <Text key={i} style={rowStyle}>
                <strong style={{ color: '#1D1D1F' }}>{`Person ${i + 1}: `}</strong>
                <span style={{ color: '#333' }}>
                  {[r.name, r.company, r.contact].filter(Boolean).join(' / ') || '-'}
                </span>
              </Text>
            ))}
            <Row label="Can mention the client's name" value={mayMentionName ? 'Yes' : 'No'} />
          </>
        )}
      </Container>
    </Body>
  </Html>
)

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Text style={rowStyle}>
      <strong style={{ color: '#1D1D1F' }}>{label}: </strong>
      <span style={{ color: '#333' }}>{value || '-'}</span>
    </Text>
  )
}

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `Client feedback${typeof data.score === 'number' ? ` ${data.score}/10` : ''}${data.clientCompany ? ` - ${data.clientCompany}` : ''}${data.project ? ` (${data.project})` : ''}`,
  displayName: 'Client Feedback',
  to: 'info@bookista.sa',
  previewData: {
    project: 'Values Launch Film',
    clientCompany: 'Acme Co',
    score: 10,
    commentFinal: 'Bookista turned our values into a film our people still quote.',
    commentOriginal: 'bookista made our values into film, people still quote it',
    usedAiPolish: true,
    usedVoice: false,
    quotePermission: 'yes',
    contactName: 'Jane Doe',
    contactTitle: 'Head of Internal Communications',
    upcomingProjects: 'Film or video, Annual report — Q1 annual report',
    referrals: [{ name: 'Omar', company: 'Example Group', contact: 'omar@example.com' }],
    mayMentionName: true,
    language: 'en',
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
}
const container = { padding: '32px 28px', maxWidth: '600px' }
const h1 = { fontSize: '24px', color: '#FF0066', margin: '0 0 4px' }
const h2 = { fontSize: '15px', color: '#6510C3', margin: '18px 0 6px' }
const subtle = { fontSize: '12px', color: '#5E5A66', margin: '0 0 12px' }
const hr = { borderColor: '#E2DCE9', margin: '16px 0' }
const rowStyle = { fontSize: '14px', margin: '6px 0', lineHeight: '1.5' }
const long = {
  fontSize: '14px',
  color: '#333',
  lineHeight: '1.6',
  whiteSpace: 'pre-wrap' as const,
  margin: '0 0 8px',
}
