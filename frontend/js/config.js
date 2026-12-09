// O único arquivo que sabe onde a API mora.
const hostname = window.location.hostname;

const ambienteLocal =
  hostname === 'localhost' ||
  hostname === '127.0.0.1';

export const API_URL = ambienteLocal
  ? 'http://localhost:3000'
  : 'https://prazozero-api.onrender.com';
