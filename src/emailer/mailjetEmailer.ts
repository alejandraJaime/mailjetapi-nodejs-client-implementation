import Mailjet from 'node-mailjet'
import { IEmailer, TEmailerAttachment, TEmailerDynamicTemplateData } from './types.js'

export class MailjetEmailer implements IEmailer {
  private client: Mailjet
  private fromEmail: string
  private fromName: string

  constructor(apiKey: string, apiSecret: string, fromEmail: string, fromName: string) {
    this.client = new Mailjet({
      apiKey: apiKey,
      apiSecret: apiSecret,
    })
    this.fromEmail = fromEmail
    this.fromName = fromName
  }

  async sendEmail(
    to: string[],
    attachments: TEmailerAttachment[] | null,
    dynamicTemplateId: string | number,
    dynamicTemplateData: TEmailerDynamicTemplateData,
  ): Promise<void> {
    try {
      const emailMessages = to.map((email) => {
        return {
          From: {
            Email: this.fromEmail,
            Name: this.fromName,
          },
          To: [{ Email: email }],
          TemplateID: Number(dynamicTemplateId),
          TemplateLanguage: true,
          Subject: dynamicTemplateData.subject,
          Variables: {
            jobName: dynamicTemplateData.jobName,
            jobType: dynamicTemplateData.jobType,
            jobSubtype: dynamicTemplateData.jobSubtype,
            jobStatus: dynamicTemplateData.jobStatus,
            jobLastUpdatedAt: dynamicTemplateData.jobLastUpdatedAt,
            notificationSettingsURL: dynamicTemplateData.notificationSettingsURL,
            jobDetailsPageURL: dynamicTemplateData.jobDetailsPageURL,
            subject: dynamicTemplateData.subject,
            emailMainTitle: dynamicTemplateData.emailMainTitle,
          },
          Attachments: attachments?.map((attachment) => ({
            ContentType: attachment.type,
            Filename: attachment.filename,
            Base64Content: Buffer.from(attachment.content).toString('base64'),
          })),
        }
      })

      const emailRequest: any = {
        SandboxMode: false,
        Messages: emailMessages,
      }

      console.log('emailMessages')
      console.log(JSON.stringify(emailMessages))

      const emailData: any = {
        SandboxMode: false,
        Messages: [
          {
            From: {
              Email: this.fromEmail,
              Name: this.fromName,
            },
            /* To: [
              {
                Email: to,
              },
            ], */
            To: to.map((email) => {
              return { Email: email }
            }),
            TemplateID: Number(dynamicTemplateId),
            TemplateLanguage: true,
            Subject: dynamicTemplateData.subject,
            Variables: {
              jobName: dynamicTemplateData.jobName,
              jobType: dynamicTemplateData.jobType,
              jobSubtype: dynamicTemplateData.jobSubtype,
              jobStatus: dynamicTemplateData.jobStatus,
              jobLastUpdatedAt: dynamicTemplateData.jobLastUpdatedAt,
              notificationSettingsURL: dynamicTemplateData.notificationSettingsURL,
              jobDetailsPageURL: dynamicTemplateData.jobDetailsPageURL,
              subject: dynamicTemplateData.subject,
              emailMainTitle: dynamicTemplateData.emailMainTitle,
            },
          },
        ],
      }

      // Add attachments if provided
      if (attachments && attachments.length > 0) {
        emailData.Messages[0].Attachments = attachments.map((attachment) => ({
          ContentType: attachment.type,
          Filename: attachment.filename,
          Base64Content: Buffer.from(attachment.content).toString('base64'),
        }))
      }

      //const response = await this.client.post('send', { version: 'v3.1' }).request(emailData)
      /* const response = await this.client
        .post('send', { version: 'v3.1' })
        .request({ SandboxMode: false, Messages: emailMessages }) */

      const response = await this.client.post('send', { version: 'v3.1' }).request(emailRequest)

      console.log(JSON.stringify(response.body))

      if (response.body.Messages && response.body.Messages[0].Status === 'success') {
        console.log(`Email sent successfully to ${to}`)
      } else {
        throw new Error(`Failed to send email to ${to}`)
      }
    } catch (error) {
      console.error('Error sending email:', error)
      throw new Error(
        `Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}`,
      )
    }
  }
}

// Factory function to create a MailjetEmailer instance
export function createMailjetEmailer(
  apiKey: string,
  apiSecret: string,
  fromEmail: string,
  fromName: string,
): MailjetEmailer {
  return new MailjetEmailer(apiKey, apiSecret, fromEmail, fromName)
}
