const configuredUrl = import.meta.env.VITE_API_URL?.trim() || '';

export const API_URL = configuredUrl
  ? `${/^https?:\/\//i.test(configuredUrl) ? '' : 'https://'}${configuredUrl}`.replace(/\/+$/, '')
  : '';
