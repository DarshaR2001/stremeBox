// src/services/authService.js
import axios from 'axios';

const AUTH_API = 'https://dummyjson.com/auth';

export const loginUser = async (credentials) => {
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
  // Mock registration since DummyJSON doesn't have a register endpoint
  // In a real app, this would call a registration API
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate mock response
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