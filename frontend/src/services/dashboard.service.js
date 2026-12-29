import { API_URL } from './api';

export async function getDashboard() {
  const response = await fetch(`${API_URL}/api/dashboard`);
  if (!response.ok) throw new Error('Unable to load dashboard');
  return response.json();
}
