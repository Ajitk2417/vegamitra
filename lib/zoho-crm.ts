type WebsiteLead = {
  name: string
  company: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
}

let cachedToken = ''
let tokenExpiresAt = 0

async function getAccessToken(): Promise<string> {
  if (
    cachedToken &&
    Date.now() < tokenExpiresAt
  ) {
    return cachedToken
  }

  const clientId = process.env.ZOHO_CLIENT_ID
  const clientSecret = process.env.ZOHO_CLIENT_SECRET
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Zoho configuration missing')
  }

  const response = await fetch(
    'https://accounts.zoho.in/oauth/v2/token',
    {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    }
  )

  const data = await response.json()

  if (
    !response.ok ||
    typeof data.access_token !== 'string'
  ) {
    throw new Error('Zoho authentication failed')
  }

  cachedToken = data.access_token

  tokenExpiresAt =
    Date.now() +
    Math.max(
      0,
      Number(data.expires_in || 3600) - 120
    ) * 1000

  return cachedToken
}

export async function createZohoLead(
  lead: WebsiteLead
): Promise<string> {
  const accessToken = await getAccessToken()

  const description = [
    'VEGAMITRA WEBSITE ENQUIRY',
    '',
    `Customer Name: ${lead.name}`,
    `Company: ${lead.company || 'Not provided'}`,
    `Service: ${lead.service}`,
    `Budget: ${lead.budget || 'Not specified'}`,
    '',
    'PROJECT REQUIREMENTS',
    lead.message,
    '',
    'PRIVACY CONSENT',
    'Consent provided: Yes',
    'Purpose: Responding to business enquiry',
    'Policy: November 2026 pre-launch draft',
    `Received at: ${new Date().toISOString()}`,
  ].join('\n')

  const response = await fetch(
    'https://www.zohoapis.in/crm/v8/Leads',
    {
      method: 'POST',
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [
          {
            Last_Name: lead.name.slice(0, 80),
            Company: (
              lead.company || 'Individual Customer'
            ).slice(0, 200),
            Email: lead.email,
            Phone: lead.phone,
            Lead_Source: 'Website Enquiry',
            Lead_Status: 'New Enquiry',
            Description: description,
          },
        ],
        trigger: [],
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    }
  )

  const result = await response.json()
  const record = result.data?.[0]

  if (
    !response.ok ||
    record?.status !== 'success' ||
    !record?.details?.id
  ) {
    if (response.status === 401) {
      cachedToken = ''
      tokenExpiresAt = 0
    }

    const code = record?.code || result.code

    throw new Error(
      'Zoho lead creation failed: ' +
      (
        typeof code === 'string' &&
        /^[A-Z0-9_]{1,80}$/.test(code)
          ? code
          : response.status
      )
    )
  }

  return String(record.details.id)
}
