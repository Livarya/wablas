const { getClient } = require('../utils/waClient');
const BlastHistory = require('../models/BlastHistory');
const WajibPajak = require('../models/WajibPajak');

function normalizeNumber(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('8')) return '62' + digits;
  return digits;
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

exports.blastController = async (req, res) => {
  const { numbers, message, delay = 1500 } = req.body;
  if (!numbers || !message) return res.status(400).json({ error: 'numbers and message required' });

  const client = getClient();
  if (!client || client.info === undefined)
    return res.status(400).json({ error: 'WhatsApp client not ready. Scan QR first.' });

  const results = [];
  for (const raw of numbers) {
    const num = normalizeNumber(raw);
    try {
      await sleep(delay);
      const sent = await client.sendMessage(`${num}@c.us`, message);
      results.push({ number: num, status: 'success', id: sent.id._serialized });
    } catch (err) {
      results.push({ number: num, status: 'failed', error: err.message });
    }
  }

  await new BlastHistory({ numbers, message, results }).save();
  res.json({ results });
};

exports.addUserController = async (req, res) => {
  try {
    console.log('🔥 ADD USER - Request body:', req.body); // DEBUG
    
    const { nama, whatsappNumber, npwp, statusLapor } = req.body;
    const newUser = new WajibPajak({
      nama,
      whatsappNumber,
      npwp,
      statusLapor
    });
    
    console.log('🔥 ADD USER - New user object:', newUser); // DEBUG
    
    const savedUser = await newUser.save();
    console.log('🔥 ADD USER - Saved successfully:', savedUser); // DEBUG
    
    res.status(201).json({ message: 'User added successfully', data: savedUser });
  } catch (err) {
    console.error('❌ ADD USER - Error:', err.message); // DEBUG
    res.status(500).json({ error: err.message });
  }
};

// Ambil semua user wajib pajak
exports.getUsersController = async (req, res) => {
  try {
    console.log('🔥 GET USERS - Fetching all users...'); // DEBUG
    
    const users = await WajibPajak.find();
    console.log('🔥 GET USERS - Found users:', users.length, 'users'); // DEBUG
    console.log('🔥 GET USERS - Data:', users); // DEBUG
    
    res.json(users);
  } catch (err) {
    console.error('❌ GET USERS - Error:', err.message); // DEBUG
    res.status(500).json({ error: err.message });
  }
};