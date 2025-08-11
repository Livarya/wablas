const mongoose = require('mongoose');

const laporanSchema = new mongoose.Schema({
  judul: { type: String, required: true },
  deskripsi: { type: String, required: true },
  file_url: { type: String }, // opsional untuk lampiran
  status: {
    type: String,
    enum: ['Tugas Diberikan', 'Sedang Dikerjakan', 'Menunggu Verifikasi', 'Disetujui', 'Ditolak'],
    default: 'Tugas Diberikan'
  },
  dibuat_oleh: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dibuat_pada: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Laporan', laporanSchema);
