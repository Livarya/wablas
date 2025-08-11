import React, { useEffect, useState } from 'react';
import api from '../config/api';
import { toast } from 'react-toastify';

const BlastWhatsapp = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/api/whatsapp/users');
        if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else if (Array.isArray(res.data.data)) {
          setUsers(res.data.data);
        } else {
          setUsers([]);
        }
      } catch (err) {
        console.error(err);
        toast.error('Gagal memuat data');
        setUsers([]);
      }
    };
    fetchUsers();
  }, []);
  

  const sendBlast = async (userId) => {
    try {
      await api.post('/api/whatsapp/blast', { userId });
      toast.success('Pesan terkirim');
    } catch (err) {
      console.error(err);
      toast.error('Gagal kirim pesan');
    }
  };

  return (
    <div>
      <h2>Blast WhatsApp</h2>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.nama} - {u.whatsappNumber}
            <button onClick={() => sendBlast(u._id)}>Kirim Pesan</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlastWhatsapp;
