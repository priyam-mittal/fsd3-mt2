const API_URL = import.meta.env.VITE_API_URL || '';

export async function getItems(params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_URL}/api/items${query ? `?${query}` : ''}`);
  if (!response.ok) throw new Error('Unable to load items');
  return response.json();
}

export async function getItem(id) {
  const response = await fetch(`${API_URL}/api/items/${id}`);
  if (!response.ok) throw new Error('Unable to load item details');
  return response.json();
}

export async function createItem(payload) {
  const response = await fetch(`${API_URL}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Unable to report item');
  return data;
}

export async function updateItem(id, payload) {
  const response = await fetch(`${API_URL}/api/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Unable to update item');
  return data;
}

export async function deleteItem(id) {
  const response = await fetch(`${API_URL}/api/items/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('Unable to delete item');
  return response.json();
}
