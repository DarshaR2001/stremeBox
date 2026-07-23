// src/services/authService.js
import axios from 'axios';
import apiClient from './apiClient';

const USE_CUSTOM_BACKEND = process.env.EXPO_PUBLIC_USE_CUSTOM_BACKEND === 'true';
const AUTH_API = 'https://dummyjson.com/auth';

export const loginUser = async (credentials) => {
  if (USE_CUSTOM_BACKEND) {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  }

  try {
    const response = await axios.post(`${AUTH_API}/login`, {
      username: credentials.username,
      password: credentials.password,
    });
    
    return {
      ...response.data,
      token: response.data.token,
      username: response.data.username,
      email: response.data.email,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
    };
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
};

export const registerUser = async (userData) => {
  if (USE_CUSTOM_BACKEND) {
    try {
      const response = await apiClient.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  }

  try {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      id: Math.floor(Math.random() * 10000),
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName || 'User',
      lastName: userData.lastName || 'Name',
      token: 'mock_token_' + Date.now(),
    };
  } catch (error) {
    throw new Error('Registration failed');
  }
};