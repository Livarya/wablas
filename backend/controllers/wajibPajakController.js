const WajibPajak = require('../models/WajibPajak');

// Tambah user
exports.addUser = async (req, res) => {
  try {
    const { nama, whatsappNumber, npwp, statusLapor } = req.body;
    const newUser = new WajibPajak({
      nama,
      whatsappNumber: whatsappNumber.replace(/^0/, '62'), // normalisasi nomor
      npwp,
      statusLapor
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Ambil semua user
exports.getAllUsers = async (req, res) => {
  try {
    const users = await WajibPajak.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
