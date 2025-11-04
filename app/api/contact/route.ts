import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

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

    // Email to you (Shiv) - Notification
    const notificationHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #2563eb; white-space: pre-wrap;">
              ${message}
            </p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            You can reply directly to this email to respond to ${name}.
          </p>
        </body>
      </html>
    `;

    // Thank you email HTML
    const thankYouHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            Thank You for Reaching Out!
          </h2>
          <p>Hi ${name},</p>
          <p>
            Thank you for contacting me through my portfolio website. I've received your message and will get back to you as soon as possible.
          </p>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Your Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #2563eb; white-space: pre-wrap;">
              ${message}
            </p>
          </div>
          <p>
            In the meantime, feel free to connect with me on:{' '}
            <a href="https://www.linkedin.com/in/shiv-pratap-singh-waghel-23b925289/" 
               style="color: #2563eb; text-decoration: none;">
              LinkedIn
            </a>
          </p>
          <p style="margin-top: 30px; color: #666; font-size: 12px;">
            Best regards,<br>
            <strong>Shiv</strong>
          </p>
        </body>
      </html>
    `;

    // Send notification email to you
    const notificationMailOptions = {
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.YOUR_EMAIL || process.env.SMTP_USER,
      subject: `New Contact Form Submission from ${name}`,
      html: notificationHtml,
      replyTo: email,
    };

    // Send thank you email to the person who contacted you
    const thankYouMailOptions = {
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: email,
      subject: 'Thank you for contacting Shiv!',
      html: thankYouHtml,
    };

    // Send both emails
    const [notificationResult, thankYouResult] = await Promise.all([
      transporter.sendMail(notificationMailOptions),
      transporter.sendMail(thankYouMailOptions),
    ]);

    return NextResponse.json(
      { 
        message: 'Emails sent successfully',
        notificationId: notificationResult.messageId,
        thankYouId: thankYouResult.messageId,
      },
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
