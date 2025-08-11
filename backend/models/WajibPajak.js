// models/WajibPajak.js
const mongoose = require('mongoose');

const wajibPajakSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  whatsappNumber: { type: String, required: true },
  npwp: { type: String, required: true },
  statusLapor: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('WajibPajak', wajibPajakSchema);
