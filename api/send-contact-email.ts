import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, ADMIN_EMAIL } = process.env;

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !ADMIN_EMAIL) {
    console.error('Missing email environment variables');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const { name, phone, email, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const resend = new Resend(RESEND_API_KEY);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #346702; padding: 24px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px;">Шинэ холбоо барих хүсэлт</h1>
        <p style="color: #d4e8c2; margin: 4px 0 0; font-size: 14px;">Энх Файнанс ББСБ</p>
      </div>
      <div style="background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; width: 120px;">Нэр</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: 500;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Утас</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: 500;">${escapeHtml(phone)}</td>
          </tr>
          ${email ? `
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Имэйл</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: 500;">${escapeHtml(email)}</td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 12px 0; color: #6b7280; vertical-align: top;">Мессеж</td>
            <td style="padding: 12px 0; white-space: pre-wrap;">${escapeHtml(message)}</td>
          </tr>
        </table>
        <p style="color: #9ca3af; font-size: 12px; margin-top: 24px;">
          Энэ мэйл нь enkhfinance.mn вебсайтаас автоматаар илгээгдсэн болно.
        </p>
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from: `Энх Файнанс <${RESEND_FROM_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `Шинэ холбоо барих хүсэлт - ${name}`,
      html,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
