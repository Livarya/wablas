const express = require('express');
const router = express.Router();
const laporanController = require('../controllers/LaporanController');

// GET semua laporan
router.get('/', laporanController.getLaporan);

// GET laporan by ID
router.get('/:id', laporanController.getLaporanById);

// POST tambah laporan
router.post('/', laporanController.createLaporan);

// PUT update laporan
router.put('/:id', laporanController.updateLaporan);

// PATCH update status laporan
router.patch('/:id/status', laporanController.updateStatus);

// DELETE laporan
router.delete('/:id', laporanController.deleteLaporan);

module.exports = router;
