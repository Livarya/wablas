import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "../styles/Table.css";

export default function LaporanList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [waMessage, setWaMessage] = useState("");

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/wajibPajak`, {
        headers: { "ngrok-skip-browser-warning": "true" }
      });
      const json = await res.json();
      setData(Array.isArray(json) ? json : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredData.map((item) => item._id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = async () => {
    if (!window.confirm("Yakin hapus data terpilih?")) return;
    try {
      for (let id of selectedRows) {
        await fetch(`${API_URL}/api/wajibPajak/${id}`, { method: "DELETE" });
      }
      setSelectedRows([]);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendWA = async () => {
    if (!waMessage.trim()) {
      alert("Pesan tidak boleh kosong!");
      return;
    }

    try {
      // Ambil nomor dari data yang terpilih
      const selectedNumbers = data
        .filter((item) => selectedRows.includes(item._id))
        .map((item) => item.whatsappNumber);

      if (selectedNumbers.length === 0) {
        alert("Pilih minimal satu nomor!");
        return;
      }

      const res = await fetch(`${API_URL}/api/wa/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          numbers: selectedNumbers,
          message: waMessage
        })
      });

      const result = await res.json();

      if (res.ok) {
        alert(`Pesan berhasil dikirim ke ${result.sent} nomor`);
        setShowModal(false);
        setWaMessage("");
      } else {
        alert(result.error || "Gagal mengirim pesan");
      }
    } catch (err) {
      console.error("Error kirim WA:", err);
      alert("Terjadi kesalahan saat mengirim pesan");
    }
  };

  const handleToggleStatus = async (id) => {
    setData((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, statusLapor: !item.statusLapor }
          : item
      )
    );
    // Kalau mau update ke backend:
    // await fetch(`${API_URL}/api/wajibPajak/${id}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ statusLapor: newStatus })
    // });
  };

  const filteredData = data
    .filter((item) =>
      item.nama.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      filterStatus === "all"
        ? true
        : filterStatus === "sudah"
        ? item.statusLapor
        : !item.statusLapor
    );

  return (
    <Layout title="Daftar Wajib Pajak">
      <div className="table-card">
        {/* Filter Bar */}
        <div className="table-actions">
          <input
            type="text"
            placeholder="Cari nama..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="filter-input"
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Semua Status</option>
            <option value="sudah">Sudah Lapor</option>
            <option value="belum">Belum Lapor</option>
          </select>

          <button
            className="btn-secondary"
            disabled={selectedRows.length === 0}
            onClick={() => setShowModal(true)}
          >
            📤 WA Blast
          </button>
          <button
            className="btn-danger"
            disabled={selectedRows.length === 0}
            onClick={handleDeleteSelected}
          >
            🗑 Hapus Terpilih
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <p>Loading...</p>
        ) : filteredData.length === 0 ? (
          <p>Tidak ada data</p>
        ) : (
          <table className="data-table modern">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="checkbox-modern"
                  />
                </th>
                <th>Nama</th>
                <th>WhatsApp</th>
                <th>NPWP</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item._id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(item._id)}
                      onChange={() => handleSelectRow(item._id)}
                      className="checkbox-modern"
                    />
                  </td>
                  <td>{item.nama}</td>
                  <td>{item.whatsappNumber}</td>
                  <td>{item.npwp}</td>
                  <td>
                    <span
                      className={`badge ${item.statusLapor ? "success" : "danger"}`}
                      onClick={() => handleToggleStatus(item._id)}
                      style={{ cursor: "pointer" }}
                    >
                      {item.statusLapor ? "Sudah" : "Belum"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal WA Blast */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>WA Blast</h3>
            <textarea
              placeholder="Tulis pesan WhatsApp..."
              value={waMessage}
              onChange={(e) => setWaMessage(e.target.value)}
            ></textarea>
            <div className="modal-actions">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary"
              >
                Batal
              </button>
              <button onClick={handleSendWA} className="btn-primary">
                Kirim
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
