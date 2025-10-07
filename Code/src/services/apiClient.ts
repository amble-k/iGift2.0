import axios from 'axios';

const baseURL =
  (import.meta.env?.VITE_API_BASE_URL && import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')) ||
  'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL,
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message =
        error.response.data?.message ||
        error.response.statusText ||
        '请求失败，请稍后重试';
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(new Error('网络请求未响应，请检查网络连接'));
    }
    return Promise.reject(error);
  },
);

export default apiClient;
