# Atharvaa Solutions

Next.js website for Atharvaa Solutions, converted from the original static HTML site.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connect the contact form to Google Forms

The current Atharvaa Solutions Google Form is already configured as the server-side default in `app/actions.ts`; no environment variables are required for deployment. Follow the steps below only when creating or replacing the form.

1. Create a Google Form with these questions:
   - **Full Name** — Short answer, required
   - **Business Email** — Short answer, required, with email response validation
   - **Company** — Short answer, optional
   - **Area of Interest** — Dropdown, required
   - **Message** — Paragraph, required
2. Add these exact Area of Interest choices: `Technology Consulting`, `AI & Innovation`, `Talent Solutions`, `Cost Intelligence`, `Partnership`, and `Other`.
3. Publish the form for anyone with the link. For a public website, do not require Google sign-in or limit users to one response. Use the explicit Business Email question above instead of Google Forms' automatic email collection.
4. In Google Forms, choose **More (three dots) → Pre-fill form**. Enter a recognizable value in every question, click **Get link**, and open or copy the generated URL. Each answer appears as a query parameter such as `entry.123456789=Sample`; match each `entry.*` ID to its question.
5. To override the built-in form, copy `.env.example` to `.env.local`. Paste the five field IDs and set `GOOGLE_FORM_ACTION_URL` from the public form URL:

   ```text
   Public URL: https://docs.google.com/forms/d/e/FORM_ID/viewform
   Action URL: https://docs.google.com/forms/d/e/FORM_ID/formResponse
   ```

6. Restart `npm run dev`, submit one test inquiry, and confirm it appears under the Google Form's **Responses** tab. You can also link the Responses tab to a Google Sheet.
7. If you use overrides in production, add the same six values under Vercel **Project Settings → Environment Variables**, apply them to Production (and Preview if wanted), and redeploy.

The browser submits to a Next.js Server Action, which validates the fields and forwards them to Google. The Google Form URL and field mappings remain server-side.

## Quality checks

```bash
npm run lint
npm run build
```
