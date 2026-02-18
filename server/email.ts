import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

async function getUncachableResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

const RECIPIENT_EMAIL = 'support@keystoneoffshoreinc.online';

interface ContactEmailData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  message: string;
}

export async function sendContactNotification(data: ContactEmailData): Promise<void> {
  try {
    const { client, fromEmail } = await getUncachableResendClient();

    await client.emails.send({
      from: fromEmail || 'Keystone Offshore <onboarding@resend.dev>',
      to: RECIPIENT_EMAIL,
      subject: `New Contact Form: ${data.subject} - from ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #040c18; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #22d3ee; margin: 0; font-size: 20px;">Keystone Offshore Inc</h1>
            <p style="color: #94a3b8; margin: 5px 0 0;">New Contact Form Submission</p>
          </div>
          <div style="background: #f8fafc; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155; width: 120px;">Name:</td>
                <td style="padding: 8px 0; color: #1e293b;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${data.email}" style="color: #0284c7;">${data.email}</a></td>
              </tr>
              ${data.company ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #334155;">Company:</td><td style="padding: 8px 0; color: #1e293b;">${data.company}</td></tr>` : ''}
              ${data.phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #334155;">Phone:</td><td style="padding: 8px 0; color: #1e293b;">${data.phone}</td></tr>` : ''}
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #334155;">Subject:</td>
                <td style="padding: 8px 0; color: #1e293b;">${data.subject}</td>
              </tr>
            </table>
            <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
              <p style="font-weight: bold; color: #334155; margin-bottom: 8px;">Message:</p>
              <p style="color: #1e293b; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
            </div>
          </div>
          <p style="color: #94a3b8; font-size: 12px; margin-top: 16px; text-align: center;">
            This email was sent from the Keystone Offshore Inc website contact form.
          </p>
        </div>
      `,
    });

    console.log(`Contact notification email sent to ${RECIPIENT_EMAIL} for inquiry from ${data.name}`);
  } catch (error) {
    console.error('Failed to send contact notification email:', error);
  }
}
