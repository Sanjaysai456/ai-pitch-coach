export const config = {
  mockMode: import.meta.env.VITE_MOCK_MODE === 'true',
  apiBase: import.meta.env.VITE_API_BASE || 'http://localhost:4000',
};
