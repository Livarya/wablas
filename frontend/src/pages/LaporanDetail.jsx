import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../config/api';
import { toast } from 'react-toastify';

const LaporanDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/whatsapp/users/${id}`);
        setUser(res.data);
      } catch (err) {
        console.error(err);
        toast.error('Gagal memuat detail wajib pajak');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <p>Memuat detail...</p>;
  if (!user) return <p>Data tidak ditemukan</p>;

  return (
    <div>
      <h2>Detail Wajib Pajak</h2>
      <p><strong>Nama:</strong> {user.nama}</p>
      <p><strong>Nomor WA:</strong> {user.whatsappNumber}</p>
      <p><strong>NPWP:</strong> {user.npwp}</p>
      <p><strong>Status Lapor:</strong> {user.statusLapor ? 'Sudah Lapor' : 'Belum Lapor'}</p>

      <Link to="/">
        <button>Kembali ke Home</button>
      </Link>
    </div>
  );
};

export default LaporanDetail;
