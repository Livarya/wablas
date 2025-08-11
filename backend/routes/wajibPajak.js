// routes/wajibPajak.js
const express = require('express');
const router = express.Router();
const WajibPajak = require('../models/WajibPajak');

// GET semua data wajib pajak
router.get('/', async (req, res) => {
  try {
    const data = await WajibPajak.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST tambah data wajib pajak
router.post('/', async (req, res) => {
  try {
    const newData = new WajibPajak(req.body);
    await newData.save();
    res.status(201).json(newData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE hapus data wajib pajak
router.delete('/:id', async (req, res) => {
  try {
    await WajibPajak.findByIdAndDelete(req.params.id);
    res.json({ message: 'Data berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
