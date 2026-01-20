import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/';


const userApiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// we can intercept the response 
userApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    throw error;
  }
);

export default userApiClient;