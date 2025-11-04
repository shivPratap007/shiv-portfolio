import { ContactNotificationEmail, ThankYouEmail } from '../../../components/EmailTemplates';
import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Send email to you (Shiv)
    const notificationEmail = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
      to: process.env.YOUR_EMAIL || 'your.email@example.com',
      subject: `New Contact Form Submission from ${name}`,
      react: ContactNotificationEmail({ name, email, message }),
      replyTo: email,
    });

    // Send thank you email to the person who contacted you
    const thankYouEmail = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
      to: email,
      subject: 'Thank you for contacting Shiv!',
      react: ThankYouEmail({ name, message }),
    });

    if (notificationEmail.error || thankYouEmail.error) {
      return NextResponse.json(
        { error: notificationEmail.error || thankYouEmail.error },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Emails sent successfully', data: notificationEmail.data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
