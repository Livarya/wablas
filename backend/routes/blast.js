// routes/blast.js
const express = require('express');
const router = express.Router();
const WajibPajak = require('../models/WajibPajak');
const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
  authStrategy: new LocalAuth()
});

client.on('qr', qr => console.log('Scan QR:', qr));
client.on('ready', () => console.log('WhatsApp ready'));
client.initialize();

router.post('/', async (req, res) => {
  const { message } = req.body;
  try {
    const targetList = await WajibPajak.find({ statusLapor: 'Belum' });
    for (const target of targetList) {
      await client.sendMessage(`62${target.nohp}@c.us`, message);
    }
    res.json({ success: true, count: targetList.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
