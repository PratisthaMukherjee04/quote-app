import axios from "axios";

const API = "http://localhost:5000/api/quotes";


// GET ALL QUOTES
export const getQuotes = () => {
  return axios.get(API);
};


// CREATE QUOTE
export const createQuote = (quoteData, token) => {
  return axios.post(API, quoteData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};


// DELETE QUOTE
export const deleteQuote = (id, token) => {
  return axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

// UPDATE QUOTE
export const updateQuote = (id, quoteData, token) => {
  return axios.put(`${API}/${id}`, quoteData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};