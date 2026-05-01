import axios from 'axios';
import useAuthStore from '../store/authStore';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle 401 Unauthorized globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const api = {
  get: apiClient.get,
  post: apiClient.post,
  put: apiClient.put,
  delete: apiClient.delete,
  request: apiClient.request,
  interceptors: apiClient.interceptors,

  uploadScan: async (file, patientId) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("patient_id", patientId);
    const result = await apiClient.post("/api/scans/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return result.data;
  },

  pollScanStatus: async (scanId) => {
    const result = await apiClient.get(`/api/scans/status/${scanId}`);
    return result.data;
  },

  getAllScans: async () => {
    const result = await apiClient.get('/api/scans/');
    return result.data;
  },

  getUsers: async () => {
    const res = await apiClient.get('/api/users');
    return res.data;
  },

  downloadReport: async (scanId) => {
    const result = await apiClient.get(`/api/scans/${scanId}/report`, {
      responseType: 'blob' // Important for file handling
    });
    return result.data;
  }
};

export default api;
