# Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
RESEND_API_KEY=your_resend_api_key_here
YOUR_EMAIL=your.email@example.com
FROM_EMAIL=Portfolio <noreply@yourdomain.com>
```

## Setup Instructions

1. **Sign up for Resend**:
   - Go to https://resend.com
   - Sign up for a free account
   - Get your API key from the dashboard

2. **Verify your domain** (optional but recommended):
   - Add your domain in Resend dashboard
   - This allows you to use custom "from" email addresses
   - Otherwise, use the default `onboarding@resend.dev`

3. **Install dependencies**:
   ```bash
   npm install resend
   ```

4. **Set environment variables**:
   - Copy `.env.example` to `.env.local`
   - Add your Resend API key
   - Add your email address where you want to receive notifications
   - Add your "from" email (use your verified domain or leave default)

5. **Test the contact form**:
   - Fill out the form on your portfolio
   - Submit it
   - Check your email for the notification
   - Check the sender's email for the thank you message

## Notes

- The free Resend plan includes 3,000 emails per month
- Make sure to verify your domain for production use
- The `FROM_EMAIL` should match your verified domain in Resend
- If you don't verify a domain, use `onboarding@resend.dev` as the default

