import nodemailer from 'nodemailer';

// Returns null when email is not configured; enquiries are still saved.
export function createMailer(env) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.CONTACT_TO) return null;
  const port = Number(env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 15000,
  });
  return (e) =>
    transport.sendMail({
      from: { name: 'Website enquiries', address: env.MAIL_FROM || env.SMTP_USER },
      to: env.CONTACT_TO,
      replyTo: { name: e.name, address: e.email },
      subject: `New website enquiry from ${e.name}`,
      text: [
        `Name: ${e.name}`,
        `Organization: ${e.company || '-'}`,
        `Email: ${e.email}`,
        `Phone: ${e.phone || '-'}`,
        '',
        e.message || '(no message)',
      ].join('\n'),
    });
}
