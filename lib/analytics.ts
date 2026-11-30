type AnalyticsEvent =
  | 'generate_lead'
  | 'whatsapp_click'
  | 'service_select'
  | 'cta_click'
  | 'project_view'

type EventParameters = Record<
  string,
  string | number | boolean
>

type AnalyticsWindow = Window & {
  gtag?: (
    command: 'event',
    eventName: string,
    parameters: EventParameters
  ) => void
}

export function trackEvent(
  eventName: AnalyticsEvent,
  parameters: EventParameters = {}
) {
  if (typeof window === 'undefined') return

  try {
    const consent = localStorage.getItem(
      'vegamitra-analytics-consent'
    )

    if (consent !== 'accepted') return

    const analyticsWindow = window as AnalyticsWindow

    if (typeof analyticsWindow.gtag !== 'function') return

    analyticsWindow.gtag(
      'event',
      eventName,
      parameters
    )
  } catch {
    // Analytics must never interrupt website functionality.
  }
}
