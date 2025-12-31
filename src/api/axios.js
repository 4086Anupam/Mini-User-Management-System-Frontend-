import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mini-user-management-system-backend.onrender.com/api',
});

api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
        // Optional: Logout user if token expired, but avoiding infinite loop is key
        // localStorage.removeItem('user');
        // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
