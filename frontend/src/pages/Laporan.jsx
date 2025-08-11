import React, { useState } from "react";
import Layout from "../components/Layout";
import "../styles/Form.css";

export default function Laporan() {
  const [form, setForm] = useState({
    nama: "",
    whatsappNumber: "",
    npwp: "",
    statusLapor: false
  });

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/wajibPajak`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to submit");
      }
      setForm({ nama: "", whatsappNumber: "", npwp: "", statusLapor: false });
      alert("Data berhasil disimpan");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Gagal simpan data. Cek console.");
    }
  };

  return (
    <Layout title="Input Laporan">
      <div className="page-background"></div> {/* Blur + overlay */}
      <div className="form-wrapper">
        <div className="form-card">
          <h2 className="form-title">Tambah Wajib Pajak</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Nama Lengkap
              <input
                type="text"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                required
              />
            </label>

            <label>
              Nomor WhatsApp
              <input
                type="text"
                name="whatsappNumber"
                value={form.whatsappNumber}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                required
              />
            </label>

            <label>
              NPWP
              <input
                type="text"
                name="npwp"
                value={form.npwp}
                onChange={handleChange}
                placeholder="Masukkan NPWP"
                required
              />
            </label>

            <div className="toggle-wrapper">
              <span>Status Lapor:</span>
              <label className="switch">
                <input
                  type="checkbox"
                  name="statusLapor"
                  checked={form.statusLapor}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
              <span>{form.statusLapor ? "Sudah" : "Belum"}</span>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                Simpan Data
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
