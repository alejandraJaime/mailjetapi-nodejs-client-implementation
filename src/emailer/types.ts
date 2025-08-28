export type TEmailerAttachment = {
  content: string
  filename: string
  type: string
}

export type TEmailerDynamicTemplateData = {
  jobName: string
  jobType: string
  jobSubtype: string
  jobStatus: string
  jobLastUpdatedAt: string
  notificationSettingsURL: string
  jobDetailsPageURL: string
  subject: string
  emailMainTitle: string
}

export interface IEmailer {
  sendEmail: (
    to: string[],
    attachments: TEmailerAttachment[] | null,
    dynamicTemplateId: string | number,
    dynamicTemplateData: TEmailerDynamicTemplateData,
  ) => Promise<void>
}
