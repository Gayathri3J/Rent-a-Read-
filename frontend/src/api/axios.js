import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api', 
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (userInfo && userInfo.token) {

      config.headers.Authorization = `Bearer ${userInfo.token}`;
      console.log('Axios Request:', config.method?.toUpperCase(), config.url, 'Token attached:', !!userInfo.token);
    } else {
      delete config.headers.Authorization;
      console.log('Axios Request:', config.method?.toUpperCase(), config.url, 'No token found');
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 403) {

      localStorage.removeItem('userInfo');

      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;