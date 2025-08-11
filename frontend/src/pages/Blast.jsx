import React, { useEffect, useState } from 'react';
import api from '../config/api';
import { toast } from 'react-toastify';

const Blast = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/api/whatsapp/users');
        if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else if (Array.isArray(res.data.data)) {
          setUsers(res.data.data); // kalau backend balikin { data: [...] }
        } else {
          setUsers([]); // fallback biar gak error
        }
      } catch (err) {
        console.error(err);
        toast.error('Gagal memuat data');
        setUsers([]);
      }
    };
    fetchUsers();
  }, []);
  

  const handleBlast = async () => {
    try {
      await api.post('/api/whatsapp/blast', { message });
      toast.success('Blast berhasil dikirim');
    } catch (err) {
      console.error(err);
      toast.error('Blast gagal');
    }
  };

  return (
    <div>
      <h2>Blast Pesan</h2>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tulis pesan..."
      />
      <button onClick={handleBlast}>Kirim</button>
      <ul>
        {users.map((u) => (
          <li key={u._id}>{u.nama} - {u.whatsappNumber}</li>
        ))}
      </ul>
    </div>
  );
};

export default Blast;
