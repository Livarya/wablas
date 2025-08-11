const Laporan = require('../models/laporan');

// Get semua laporan
exports.getLaporan = async (req, res) => {
  try {
    const data = await Laporan.find().populate('dibuat_oleh', 'nama email');
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get laporan by ID
exports.getLaporanById = async (req, res) => {
  try {
    const data = await Laporan.findById(req.params.id).populate('dibuat_oleh', 'nama email');
    if (!data) return res.status(404).json({ message: 'Laporan tidak ditemukan' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tambah laporan
exports.createLaporan = async (req, res) => {
  try {
    const newLaporan = new Laporan({
      judul: req.body.judul,
      deskripsi: req.body.deskripsi,
      file_url: req.body.file_url || '',
      dibuat_oleh: req.user.id // dari middleware auth
    });
    const saved = await newLaporan.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update laporan
exports.updateLaporan = async (req, res) => {
  try {
    const updated = await Laporan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Laporan tidak ditemukan' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update status laporan
exports.updateStatus = async (req, res) => {
  try {
    const laporan = await Laporan.findById(req.params.id);
    if (!laporan) return res.status(404).json({ message: 'Laporan tidak ditemukan' });

    laporan.status = req.body.status;
    const saved = await laporan.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Hapus laporan
exports.deleteLaporan = async (req, res) => {
  try {
    const deleted = await Laporan.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Laporan tidak ditemukan' });
    res.json({ message: 'Laporan berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
