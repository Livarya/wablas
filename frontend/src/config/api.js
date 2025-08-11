import axios from 'axios';

// Ganti dengan URL backend kamu (Ngrok / Render / dll)
const API_BASE_URL ='https://0cf224944b62.ngrok-free.app';

// Instance Axios dengan prefix /api
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export { API_BASE_URL };
export default api;
