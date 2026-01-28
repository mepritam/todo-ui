import axios from 'axios';

const API_BASE_URL_USER = 'http://localhost:4000/';
// const API_BASE_URL_LIST = 'http://localhost:3002/';


const userApiClient = axios.create({
  baseURL: API_BASE_URL_USER,
  headers: {
    'Content-Type': 'application/json',
  }
});

const listApiClient = axios.create({
  baseURL: API_BASE_URL_USER,
  headers: {
    'Content-Type': 'application/json'
  }
});

// we can intercept the response 
userApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    throw error;
  }
);

export {
  userApiClient,
  listApiClient,
};