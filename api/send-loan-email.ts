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

function formatCurrency(value: number | undefined): string {
  if (!value) return '-';
  return `${value.toLocaleString()} ₮`;
}

function row(label: string, value: string | number | undefined): string {
  if (!value) return '';
  const display = typeof value === 'number' ? value.toLocaleString() : escapeHtml(String(value));
  return `
    <tr>
      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280; width: 180px; font-size: 14px;">${label}</td>
      <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 500; font-size: 14px;">${display}</td>
    </tr>
  `;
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

  const data = req.body;

  if (!data.lastName || !data.firstName || !data.phone || !data.productName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const resend = new Resend(RESEND_API_KEY);

  const genderMap: Record<string, string> = { male: 'Эрэгтэй', female: 'Эмэгтэй' };
  const employmentMap: Record<string, string> = {
    employed: 'Ажилтан',
    'self-employed': 'Хувиараа хөдөлмөрлөгч',
    business: 'Бизнес эрхлэгч',
  };

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #346702; padding: 24px 32px; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px;">Шинэ зээлийн өргөдөл</h1>
        <p style="color: #d4e8c2; margin: 4px 0 0; font-size: 14px;">Энх Файнанс ББСБ</p>
      </div>
      <div style="background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
        <h3 style="color: #346702; margin: 0 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Бүтээгдэхүүний мэдээлэл</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Бүтээгдэхүүн', data.productName)}
          ${row('Хүсэж буй дүн', formatCurrency(data.amount))}
          ${data.term ? row('Хугацаа', `${data.term} сар`) : ''}
        </table>

        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Хувийн мэдээлэл</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Овог', data.lastName)}
          ${row('Нэр', data.firstName)}
          ${row('Регистр', data.register)}
          ${row('Төрсөн огноо', data.dateOfBirth)}
          ${row('Хүйс', data.gender ? genderMap[data.gender] || data.gender : undefined)}
        </table>

        ${data.hasCoBorrower ? `
        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Хамтран зээлдэгч</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Овог', data.coLastName)}
          ${row('Нэр', data.coFirstName)}
        </table>
        ` : ''}

        ${data.employmentStatus || data.company || data.salary ? `
        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Хөдөлмөр эрхлэлт</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Статус', data.employmentStatus ? employmentMap[data.employmentStatus] || data.employmentStatus : undefined)}
          ${row('Байгууллага', data.company)}
          ${row('Цалин', data.salary ? formatCurrency(data.salary) : undefined)}
        </table>
        ` : ''}

        ${data.carModel || data.carYear || data.carPrice ? `
        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Тээврийн хэрэгсэл</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Загвар', data.carModel)}
          ${row('Үйлдвэрлэсэн он', data.carYear)}
          ${row('Үнэ', data.carPrice ? formatCurrency(data.carPrice) : undefined)}
          ${row('Урьдчилгаа', data.carDownPayment ? formatCurrency(data.carDownPayment) : undefined)}
        </table>
        ` : ''}

        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Холбоо барих</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Утас', data.phone)}
          ${row('Имэйл', data.email)}
          ${row('Хаяг', data.address)}
        </table>

        ${data.notes ? `
        <h3 style="color: #346702; margin: 24px 0 16px; font-size: 16px; border-bottom: 2px solid #346702; padding-bottom: 8px;">Нэмэлт тэмдэглэл</h3>
        <p style="white-space: pre-wrap; font-size: 14px;">${escapeHtml(data.notes)}</p>
        ` : ''}

        <p style="color: #9ca3af; font-size: 12px; margin-top: 24px;">
          Энэ мэйл нь enkhfinance.mn вебсайтаас автоматаар илгээгдсэн болно.
        </p>
      </div>
    </div>
  `;

  const emails: Promise<any>[] = [];

  // Admin notification
  emails.push(
    resend.emails.send({
      from: `Энх Файнанс <${RESEND_FROM_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `Шинэ зээлийн өргөдөл - ${escapeHtml(data.productName)} - ${escapeHtml(data.lastName)} ${escapeHtml(data.firstName)}`,
      html: adminHtml,
    })
  );

  // Applicant confirmation (if email provided)
  if (data.email) {
    const applicantHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #346702; padding: 24px 32px; border-radius: 8px 8px 0 0;">
          <h1 style="color: #ffffff; margin: 0; font-size: 20px;">Таны өргөдөл хүлээн авлаа</h1>
          <p style="color: #d4e8c2; margin: 4px 0 0; font-size: 14px;">Энх Файнанс ББСБ</p>
        </div>
        <div style="background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <p style="font-size: 16px; color: #1f2937;">Сайн байна уу, <strong>${escapeHtml(data.firstName)}</strong>!</p>
          <p style="color: #4b5563; line-height: 1.6;">
            Таны <strong>${escapeHtml(data.productName)}</strong> бүтээгдэхүүний өргөдлийг амжилттай хүлээн авлаа.
            Бид таны өргөдлийг хянаж, ажлын 1-2 өдрийн дотор тантай холбогдох болно.
          </p>
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin: 24px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              ${row('Бүтээгдэхүүн', data.productName)}
              ${row('Хүсэж буй дүн', formatCurrency(data.amount))}
              ${row('Утас', data.phone)}
            </table>
          </div>
          <p style="color: #4b5563; line-height: 1.6;">
            Асуух зүйл байвал бидэнтэй холбогдоно уу:
          </p>
          <p style="color: #4b5563;">
            <strong>Утас:</strong> 9006-7979<br>
            <strong>Имэйл:</strong> enkhfinance@gmail.com
          </p>
          <p style="color: #9ca3af; font-size: 12px; margin-top: 24px;">
            Энэ мэйл нь enkhfinance.mn вебсайтаас автоматаар илгээгдсэн болно.
          </p>
        </div>
      </div>
    `;

    emails.push(
      resend.emails.send({
        from: `Энх Файнанс <${RESEND_FROM_EMAIL}>`,
        to: data.email,
        subject: 'Таны зээлийн өргөдөл хүлээн авлаа - Энх Файнанс',
        html: applicantHtml,
      })
    );
  }

  try {
    await Promise.all(emails);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Failed to send loan application email:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
