import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Vegamitra Technologies handles personal information and protects your privacy.',
  alternates: {
    canonical: '/privacy-policy',
  },
}

const sections = [
  {
    title: 'Introduction',
    content:
      'This Privacy Policy describes how Vegamitra Technologies handles personal information submitted through its website and business communication channels. Vegamitra Technologies is based in Kochi, Kerala, India.',
  },
  {
    title: 'Information We Collect',
    content:
      'When you submit an enquiry, we may collect your name, company name, email address, telephone number, service requirements, estimated budget and message. Technical information such as IP addresses and request details may also be processed for website security and operation.',
  },
  {
    title: 'How We Use Your Information',
    content:
      'We use submitted information to respond to enquiries, understand technology requirements, prepare quotations, communicate about requested services, provide technical assistance and protect the website against misuse.',
  },
  {
    title: 'Cookies and Analytics',
    content:
      'The website may use browser storage and analytics technologies to support functionality, understand website usage and improve performance. Where required by applicable law, appropriate notice and consent mechanisms will be provided.',
  },
  {
    title: 'Third-Party Services',
    content:
      'Our website may use third-party hosting, analytics and communication services. Resend is used to process contact form email notifications. WhatsApp links allow visitors to communicate through an external messaging platform. These providers may process information according to their respective privacy policies.',
  },
  {
    title: 'Information Sharing',
    content:
      'Personal information may be shared with service providers where necessary to operate the website, respond to enquiries or deliver requested services. Information may also be disclosed where required by applicable law or lawful regulatory requests.',
  },
  {
    title: 'Data Security',
    content:
      'We implement technical measures intended to protect submitted information against unauthorized access, misuse and disclosure. However, no internet-based system can guarantee absolute security.',
  },
  {
    title: 'Data Retention',
    content:
      'Personal information should be retained only for as long as reasonably necessary to respond to enquiries, maintain business relationships, fulfil contractual obligations and comply with applicable legal requirements.',
  },
  {
    title: 'Your Privacy Rights',
    content:
      'Subject to applicable Indian law, individuals may have rights relating to access, correction, updating or erasure of personal information, withdrawal of consent and grievance redressal. Requests can be submitted through our website contact form.',
  },
  {
    title: 'International Data Processing',
    content:
      'Third-party technology providers may process information outside India. Such processing is subject to applicable legal requirements and relevant service provider arrangements.',
  },
  {
    title: 'Children’s Privacy',
    content:
      'Our website is intended primarily for business and professional users. It is not directed towards children. Any processing of children’s personal information must comply with applicable legal requirements.',
  },
  {
    title: 'Changes to This Policy',
    content:
      'This Privacy Policy may be updated to reflect changes in business operations, technology or applicable laws. Updated versions will be published on this page.',
  },
  {
    title: 'Contact and Grievances',
    content:
      'For privacy-related questions, requests or concerns, please contact Vegamitra Technologies through the website contact form. Additional grievance contact details will be provided before the official website launch.',
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Your privacy matters. Learn how we handle personal information when you interact with Vegamitra Technologies."
      sections={sections}
    />
  )
}
