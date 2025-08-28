import { MailjetEmailer, createMailjetEmailer } from './mailjetEmailer.js'
import { loadMailjetConfig } from './config.js'
import { TEmailerDynamicTemplateData, TEmailerAttachment } from './types.js'

// Example usage of the MailjetEmailer
async function exampleUsage() {
  try {
    // Load configuration from environment variables
    const config = loadMailjetConfig()

    // Create emailer instance
    const emailer = createMailjetEmailer(
      config.apiKey,
      config.apiSecret,
      config.fromEmail,
      config.fromName,
    )

    // Example email data
    const dynamicTemplateData: TEmailerDynamicTemplateData = {
      jobName: 'Some MediaOS Job Name that is different',
      jobType: 'YouTube',
      jobSubtype: 'Video',
      jobStatus: 'COMPLETE',
      jobLastUpdatedAt: '2025/01/01',
      notificationSettingsURL: 'https://www.google.com',
      jobDetailsPageURL: 'https://www.google.com',
      subject: '💁🏻✅ Your MediaOS job has completed trafficking!',
      emailMainTitle: '💁🏻✅ Some MediaOS Job Name Completed Trafficking Successfully!',
    }

    // Example attachments (optional)
    const attachments: TEmailerAttachment[] = [
      {
        content: 'This is the content of a log file',
        filename: 'processing_log.txt',
        type: 'text/plain',
      },
    ]

    // Send email
    await emailer.sendEmail(
      ['mail1@someemail.com', 'mail2@someemail.com'],
      null,
      1234, // change this to your template ID
      dynamicTemplateData,
    )

    console.log('Example email sent successfully!')
  } catch (error) {
    console.error('Error in example:', error)
  }
}

// Export for use in other files
export { exampleUsage }
