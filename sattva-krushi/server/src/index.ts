import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // Log the contact submission (add nodemailer here for real email)
  console.log('Contact Form Submission:', { name, email, phone, subject, message });

  // If you want to send email, configure nodemailer:
  // const transporter = nodemailer.createTransport({...});
  // await transporter.sendMail({...});

  res.json({ success: true, message: 'Message received. We will get back to you soon.' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Sattva Krushi Rasayan API' });
});

// Products endpoint (can expand with DB later)
app.get('/api/products', (req, res) => {
  res.json({ message: 'Products are served from frontend data. Connect a DB for dynamic products.' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
