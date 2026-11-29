import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Website usage and general business terms for Vegamitra Technologies.',
  alternates: {
    canonical: '/terms-and-conditions',
  },
}

const sections = [
  {
    title: 'Introduction',
    content:
      'These Terms and Conditions govern the use of the Vegamitra Technologies website. Specific commercial services may be governed by separate written agreements, quotations or statements of work.',
  },
  {
    title: 'Website Usage',
    content:
      'Visitors must use this website lawfully and must not attempt to disrupt its operation, gain unauthorized access, distribute malicious software or misuse its communication facilities.',
  },
  {
    title: 'Technology Services',
    content:
      'Vegamitra Technologies presents services relating to managed IT, infrastructure, cybersecurity, printer and document solutions, software development, cloud technologies, automation and technical support. Availability and delivery conditions are subject to individual project requirements and written agreements.',
  },
  {
    title: 'Quotations and Agreements',
    content:
      'Submitting an enquiry does not create a binding service agreement. Project scope, pricing, deliverables, timelines and responsibilities must be confirmed through an accepted quotation or written agreement.',
  },
  {
    title: 'Payments and Taxes',
    content:
      'Payment schedules, applicable taxes, advance payments and other commercial conditions will be specified in the relevant quotation or service agreement. No payment obligation arises solely from browsing this website.',
  },
  {
    title: 'Intellectual Property',
    content:
      'Website branding, original content and design elements are protected by applicable intellectual property laws. Third-party trademarks remain the property of their respective owners. Ownership of project deliverables will be determined by the applicable written agreement.',
  },
  {
    title: 'Customer Responsibilities',
    content:
      'Customers are responsible for providing accurate project requirements, authorized system access and necessary approvals. Responsibilities for data backups, software licensing and operational security should be defined in the relevant service agreement.',
  },
  {
    title: 'Third-Party Products and Services',
    content:
      'Technology solutions may involve third-party hardware, software, cloud platforms and service providers. Their warranties, licensing conditions and service availability may be governed by separate provider terms.',
  },
  {
    title: 'Warranty and Technical Support',
    content:
      'Warranty coverage, maintenance periods, response times and technical support commitments will be specified in individual service agreements. General website descriptions do not constitute a guaranteed service-level agreement.',
  },
  {
    title: 'Cancellation and Refunds',
    content:
      'Cancellation, termination and refund conditions will be determined by the relevant commercial agreement and applicable law. Nothing in these terms is intended to restrict mandatory statutory consumer rights.',
  },
  {
    title: 'Limitation of Liability',
    content:
      'Website information is provided for general informational purposes. To the extent permitted by applicable law, Vegamitra Technologies does not guarantee uninterrupted website availability or the accuracy of every third-party resource. Liability relating to contracted services will be governed by the relevant agreement and applicable law.',
  },
  {
    title: 'Privacy',
    content:
      'Personal information submitted through this website is addressed in our Privacy Policy. Visitors should review that policy before submitting personal information.',
  },
  {
    title: 'Governing Law',
    content:
      'These website terms are intended to be governed by the applicable laws of India. Dispute resolution and jurisdiction for commercial services may be specified in separate agreements, subject to mandatory legal requirements.',
  },
  {
    title: 'Changes to These Terms',
    content:
      'These Terms and Conditions may be updated to reflect changes in business operations or applicable law. Revised versions will be published on this page.',
  },
  {
    title: 'Contact Information',
    content:
      'For questions regarding these terms, quotations or technology services, please contact Vegamitra Technologies through the website contact form.',
  },
]

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="Understand the general terms governing our website, business communications and technology services."
      sections={sections}
    />
  )
}
