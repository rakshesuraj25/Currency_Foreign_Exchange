import axios from 'axios';

const API_URL = 'http://localhost:8765/auth'; // Using API Gateway

const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('userEmail', response.data.email);
  }
  return response.data;
};

const register = async (email, password) => {
  const response = await axios.post(`${API_URL}/register`, { email, password });
  return response.data;
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userEmail');
};

const authService = {
  login,
  register,
  logout
};

export default authService;
