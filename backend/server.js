// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const wajibPajakRoutes = require('./routes/wajibPajak');

// ===== WhatsApp WA-Web.js =====
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');
const qrcodeTerminal = require('qrcode-terminal'); // 🔹 Tambahan

const app = express();

// ===== Middleware =====
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning']
}));
app.use(express.json());

// ===== Database =====
connectDB();

// ===== WhatsApp Client =====
let qrCodeData = '';
let isReady = false;

const client = new Client({
  authStrategy: new LocalAuth(), // Simpan session biar ga scan QR terus
  puppeteer: { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', async (qr) => {
  // 🔹 Tampilkan QR di console
  qrcodeTerminal.generate(qr, { small: true });

  // 🔹 Simpan QR code untuk API frontend
  qrCodeData = await qrcode.toDataURL(qr);

  console.log('📲 Scan QR untuk login WhatsApp (lihat console atau buka /api/wa/qr)');
});

client.on('ready', () => {
  console.log('✅ WhatsApp client siap!');
  isReady = true;
});

client.on('authenticated', () => {
  console.log('🔑 WhatsApp terautentikasi');
});

client.initialize();

// ===== Routes API =====
app.use('/api/wajibPajak', wajibPajakRoutes);

// Health check
app.get('/api', (req, res) => {
  res.json({ message: 'Backend API is running', timestamp: new Date().toISOString() });
});

// Endpoint ambil QR
app.get('/api/wa/qr', (req, res) => {
  if (isReady) {
    return res.json({ status: 'ready' });
  }
  if (qrCodeData) {
    res.json({ status: 'qr', qr: qrCodeData });
  } else {
    res.json({ status: 'loading' });
  }
});

// Endpoint kirim pesan WA
app.post('/api/wa/send', async (req, res) => {
  try {
    const { numbers, message } = req.body;
    if (!isReady) {
      return res.status(400).json({ error: 'WhatsApp client belum siap' });
    }
    for (let num of numbers) {
      const formatted = num.startsWith('62') ? num : '62' + num.replace(/^0/, '');
      await client.sendMessage(`${formatted}@c.us`, message);
    }
    res.json({ success: true, sent: numbers.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal kirim pesan' });
  }
});

// ===== Serve frontend build (React) =====
const frontendPath = path.join(__dirname, '../frontend/build');
app.use(express.static(frontendPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// ===== Start server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
