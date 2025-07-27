import express, { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;

// POST /send-email
app.post('/send-email', async (req: Request, res: Response) => {
  const { subject, text, html } = req.body;

  // Configure transporter for Gmail SMTP
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: 'ktsyr1@gmail.com',
      subject,
      text,
      html,
    });
    res.json({ success: true, info });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Email sender API running on port ${PORT}`);
}); 