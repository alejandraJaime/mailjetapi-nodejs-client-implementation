# Mailjet API Emailer

This project implements an email service using the Mailjet API with TypeScript. This was done to get familiarized with the Mailjet API, to use in other integrations. It's NOT built with a ton of security or error handling, just to get an idea of how to send emails through the API.

I strongly suggest reading the files in the emailer folder to configure everything properly. You can run the code in dev mode and it will auto reload, since it's configured to work with nodemon, but that might be a disservice for this test--you could get spammed with mails if you're not careful.

**Important Note:** This implementation uses the Send 3.1 API. For implementing with Send 3.0 look at their [documentation](https://dev.mailjet.com/email/reference/send-emails#v3_post_send) for guidance.

## To-Dos

- Add .env support
- Clean up some of the code

## Setup

0. **Set up your Mailjet account.** You can create a Mailjet account for free, since it has a free tier that allows for 200 emails per day--for up-to-date information go to [their pricing page](https://www.mailjet.com/pricing/). Once you set up the account, you should

- Verify an email sender
- If possible, verify a domain.
- Set up a template for your email. These can be dynamic. For information on how to make a template dynamic, go to [their documentation on templates](https://dev.mailjet.com/email/guides/send-api-v31/#use-a-template).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up mailjet configuration:
   In `emailer/config.ts`, add the API Key and secret obtained from Mailjet. Also include the email address of the sender, which needs to be verified in Mailjet, and the fromName which can be customized to your specific use (for example, `My App's Transactional Email Notificator`).

   ```
   const apiKey = ''
   const apiSecret = ''
   const fromEmail = ''  // needs to be a verified sender in Mailjet, otherwise the request to send emails will fail
   const fromName = ''
   ```

   You can get your API credentials from the [Mailjet dashboard](https://app.mailjet.com/account/api_keys).

3. Set up the call to the class to send the message.

## Usage

The `MailjetEmailer` class implements the `IEmailer` interface and provides a complete email sending solution:

```typescript
import { createMailjetEmailer } from './src/emailer/mailjetEmailer.js'
import { loadMailjetConfig } from './src/emailer/config.js'

// Load configuration
const config = loadMailjetConfig()

// Create emailer instance
const emailer = createMailjetEmailer(
  config.apiKey,
  config.apiSecret,
  config.fromEmail,
  config.fromName,
)

// Send email
await emailer.sendEmail(
  'recipient@example.com',
  attachments, // optional
  'template_id', // your Mailjet template ID
  dynamicTemplateData,
)
```

## Features

- ✅ Implements the `IEmailer` interface
- ✅ Supports dynamic templates with variables
- ✅ Handles file attachments
- ✅ Proper error handling and logging
- ✅ TypeScript support
- ✅ Environment-based configuration

## Running the Project

Development mode:

```bash
npm run dev
```

Build and run:

```bash
npm run build
npm start
```

## Project Structure

- `src/emailer/types.ts` - Type definitions and interfaces
- `src/emailer/mailjetEmailer.ts` - Main Mailjet implementation
- `src/emailer/config.ts` - Configuration management
- `src/emailer/example.ts` - Usage examples
- `src/app.ts` - Main caller for the project
