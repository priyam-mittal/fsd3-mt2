const configuredUrl = import.meta.env.VITE_API_URL?.trim() || '';
const serviceHost = configuredUrl.includes('.') ? configuredUrl : `${configuredUrl}.onrender.com`;

export const API_URL = configuredUrl
  ? (/^https?:\/\//i.test(configuredUrl) ? configuredUrl : `https://${serviceHost}`).replace(/\/+$/, '')
  : '';
