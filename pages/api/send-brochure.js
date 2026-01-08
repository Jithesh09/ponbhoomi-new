import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, mobile, bhkType } = req.body || {};

    if (!name || !mobile) {
      return res.status(400).json({ error: 'Name and mobile are required' });
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      SMTP_FROM,
      SALES_EMAIL
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      return res.status(500).json({
        error: 'SMTP is not configured on the server.',
      });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const subject = 'New Brochure Lead - Renaatus Varam';
    const text = `New lead submitted:
Name: ${name}
Mobile: ${mobile}
BHK Type: ${bhkType || 'Not provided'}
`;
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 12px;">
        <h3>New Brochure Lead</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>BHK Type:</strong> ${bhkType || 'Not provided'}</p>
      </div>
    `;


    await transporter.sendMail({
      from: SMTP_FROM,
      to: SALES_EMAIL || 'sales@renaatusvaram.com',
      subject,
      text,
      html,
    });

    return res.status(200).json({
      success: true,
      message: 'Lead submitted successfully.',
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return res.status(500).json({
      error: 'Failed to process request. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}

