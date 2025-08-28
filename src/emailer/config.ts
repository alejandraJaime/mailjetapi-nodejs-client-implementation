export interface MailjetConfig {
  apiKey: string
  apiSecret: string
  fromEmail: string
  fromName: string
}

// Load configuration from environment variables
export function loadMailjetConfig(): MailjetConfig {
  const apiKey = ''
  const apiSecret = ''
  const fromEmail = ''
  const fromName = ''

  if (!apiKey || !apiSecret || !fromEmail || !fromName) {
    throw new Error(
      'Missing required Mailjet configuration. Please set the following environment variables:\n' +
        'MAILJET_API_KEY, MAILJET_API_SECRET, MAILJET_FROM_EMAIL, MAILJET_FROM_NAME',
    )
  }

  return {
    apiKey,
    apiSecret,
    fromEmail,
    fromName,
  }
}
