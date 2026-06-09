import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
  headers: {
    'Content-Type': 'application/json',
    'x-admin-token': 'smartcampus_secret_2024'
  }
});

export default api;