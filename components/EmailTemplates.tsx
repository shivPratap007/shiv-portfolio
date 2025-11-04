import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

interface ContactNotificationEmailProps {
  name: string;
  email: string;
  message: string;
}

export const ContactNotificationEmail = ({
  name,
  email,
  message,
}: ContactNotificationEmailProps) => (
  <Html>
    <Head />
    <Preview>New Contact Form Submission from {name}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Contact Form Submission</Heading>
        <Section style={section}>
          <Text style={label}>Name:</Text>
          <Text style={value}>{name}</Text>
        </Section>
        <Section style={section}>
          <Text style={label}>Email:</Text>
          <Text style={value}>{email}</Text>
        </Section>
        <Section style={section}>
          <Text style={label}>Message:</Text>
          <Text style={messageBox}>{message}</Text>
        </Section>
        <Text style={footer}>
          You can reply directly to this email to respond to {name}.
        </Text>
      </Container>
    </Body>
  </Html>
);

interface ThankYouEmailProps {
  name: string;
  message: string;
}

export const ThankYouEmail = ({ name, message }: ThankYouEmailProps) => (
  <Html>
    <Head />
    <Preview>Thank you for contacting Shiv!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Thank You for Reaching Out!</Heading>
        <Text style={text}>Hi {name},</Text>
        <Text style={text}>
          Thank you for contacting me through my portfolio website. I've received
          your message and will get back to you as soon as possible.
        </Text>
        <Section style={section}>
          <Text style={label}>Your Message:</Text>
          <Text style={messageBox}>{message}</Text>
        </Section>
        <Text style={text}>
          In the meantime, feel free to connect with me on:{' '}
          <Link href="https://www.linkedin.com/in/shiv-pratap-singh-waghel-23b925289/" style={link}>
            LinkedIn
          </Link>
        </Text>
        <Text style={footer}>
          Best regards,
          <br />
          <strong>Shiv</strong>
        </Text>
      </Container>
    </Body>
  </Html>
);

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  maxWidth: '560px',
};

const h1 = {
  color: '#2563eb',
  fontSize: '24px',
  fontWeight: 'bold',
  margin: '40px 0',
  padding: '0',
  borderBottom: '2px solid #2563eb',
  paddingBottom: '10px',
};

const section = {
  margin: '20px 0',
  padding: '20px',
  backgroundColor: '#f8f9fa',
  borderRadius: '8px',
};

const label = {
  fontSize: '14px',
  fontWeight: 'bold',
  margin: '0 0 5px 0',
};

const value = {
  fontSize: '16px',
  margin: '0',
  color: '#000000',
};

const messageBox = {
  fontSize: '16px',
  margin: '10px 0 0 0',
  padding: '15px',
  backgroundColor: '#ffffff',
  borderRadius: '4px',
  borderLeft: '4px solid #2563eb',
  whiteSpace: 'pre-wrap' as const,
};

const text = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#000000',
  margin: '16px 0',
};

const link = {
  color: '#2563eb',
  textDecoration: 'underline',
};

const footer = {
  color: '#666666',
  fontSize: '12px',
  lineHeight: '24px',
  marginTop: '30px',
};

