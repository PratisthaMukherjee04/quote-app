import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const signupUser = (userData) => {
  return axios.post(`${API}/signup`, userData);
};

export const loginUser = (userData) => {
  return axios.post(`${API}/login`, userData);
};