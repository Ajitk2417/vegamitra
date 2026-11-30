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
      'We use essential browser storage to support website functionality and remember your privacy preferences. Optional analytics are provided through Google Analytics 4 (GA4). Analytics tracking is enabled only after you select Accept Analytics. Google Analytics may process page views, device information, approximate location, traffic sources and website interactions. Analytics cookies may include _ga and _ga_* identifiers. You can reject optional analytics without losing access to our website or services. Advertising personalization and Google Signals are disabled in our website analytics configuration.',
  },
  {
    title: 'Managing Your Analytics Preferences',
    content:
      'You can accept or reject optional analytics through our privacy consent banner. Your preference is stored locally in your browser. You can change or withdraw your consent at any time using Privacy Settings in the website footer. Withdrawal disables future website analytics tracking and removes accessible Google Analytics cookies. Withdrawal does not automatically delete information previously collected. Clearing browser storage may reset your saved preference.',
  },
  {
    title: 'Security and Bot Protection',
    content:
      'We use Cloudflare Turnstile to protect our contact form against automated submissions, spam, malicious activity and abuse. This security service may process technical information, including IP addresses, browser and device characteristics, network information and security-related interaction signals. Verification tokens are processed to determine whether a contact form submission is valid. Turnstile operates independently of optional analytics preferences and is required to submit an enquiry through our contact form. You may alternatively contact us by email. Cloudflare processes information according to its applicable privacy policies, available at https://www.cloudflare.com/privacypolicy/.',
  },
  {
    title: 'Request Rate Limiting and Abuse Prevention',
    content:
      'We use Upstash Redis to enforce request limits and protect our contact form against excessive requests, automated abuse and service disruption. Our rate limiting system uses hashed IP-based identifiers, request counters and temporary expiry records. These identifiers are used for security purposes and are not treated as fully anonymous information. The rate limiting database is not used to store contact form names, email addresses, telephone numbers or enquiry messages. Security records are configured to expire automatically. This protection operates independently of optional analytics preferences. Upstash processes information according to its applicable privacy policy, available at https://upstash.com/privacy.',
  },
  {
    title: 'Third-Party Services',
    content:
      'Our website uses Vercel for hosting, Cloudflare for domain services, email routing and Turnstile security verification, Resend for contact form email notifications, Upstash Redis for distributed rate limiting and abuse prevention, and Google Analytics 4 for optional website analytics. WhatsApp links allow visitors to communicate through an external messaging platform. These providers may process information according to their respective privacy policies. We do not intentionally send contact form names, email addresses, telephone numbers or enquiry messages to Google Analytics.',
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
      'For privacy-related questions, requests or concerns, please contact Vegamitra Technologies at hello@vegamitra.com or through the website contact form. Our business is based in Kochi, Kerala, India. Additional designated grievance contact details will be published when finalized.',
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
