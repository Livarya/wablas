import React, { useEffect, useState } from 'react';
import api from '../config/api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Home = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/whatsapp/users');
      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else {
        setUsers([]);
      }
    } catch (err) {
      console.error(err);
      toast.error('Gagal memuat data');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p>Memuat data...</p>;

  return (
    <div>
      <h2>Daftar Wajib Pajak</h2>
      <Link to="/laporan">
        <button>+ Tambah Data</button>
      </Link>
      <br /><br />
      {users.length === 0 ? (
        <p>Belum ada data wajib pajak.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Nomor WA</th>
              <th>NPWP</th>
              <th>Status Lapor</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u._id}>
                <td>{i + 1}</td>
                <td>{u.nama}</td>
                <td>{u.whatsappNumber}</td>
                <td>{u.npwp}</td>
                <td>{u.statusLapor ? 'Sudah Lapor' : 'Belum Lapor'}</td>
                <td>
                  <Link to={`/laporan/${u._id}`}>
                    <button>Lihat Detail</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Home;
