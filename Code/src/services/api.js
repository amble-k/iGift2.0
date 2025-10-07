const API_BASE_URL =
  (import.meta.env?.VITE_API_BASE_URL && import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')) ||
  'http://localhost:3000/api';

const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  const isJson = contentType && contentType.includes('application/json');
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message = isJson && payload?.message ? payload.message : response.statusText;
    const error = new Error(message || 'Request failed');
    if (isJson && payload && typeof payload === 'object') {
      error.details = payload;
    }
    throw error;
  }

  return payload;
};

export const fetchQuestionnaire = async () => {
  const response = await fetch(`${API_BASE_URL}/questions`);
  return handleResponse(response);
};

export const fetchAbilities = async () => {
  const response = await fetch(`${API_BASE_URL}/abilities`);
  return handleResponse(response);
};

export const submitAnswers = async (answers) => {
  const response = await fetch(`${API_BASE_URL}/match`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers }),
  });
  return handleResponse(response);
};
