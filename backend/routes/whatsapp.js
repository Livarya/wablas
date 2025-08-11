const express = require('express');
const router = express.Router();
const {
  blastController,
  addUserController,
  getUsersController
} = require('../controllers/whatsappController');
const WajibPajak = require('../models/WajibPajak');

// Blast pesan WhatsApp
router.post('/blast', blastController);

// Tambah user wajib pajak  
router.post('/users', addUserController);

// Ambil semua user wajib pajak
router.get('/users', getUsersController);

// Ambil user berdasarkan ID
router.get('/users/:userId', async (req, res) => {
    try {
      const user = await WajibPajak.findById(req.params.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (err) {
      console.error('Error fetching user:', err);
      res.status(500).json({ error: err.message });
    }
});

module.exports = router;