import axios from 'axios';

// Base axios instance. All requests prepend this URL.
export const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});
