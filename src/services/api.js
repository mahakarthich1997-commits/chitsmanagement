
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001"
});

// GET
export const getData = async (endpoint) => {
  const response = await API.get(`/${endpoint}`);
  return response.data;
};

// POST
export const addData = async (endpoint, data) => {
  const response = await API.post(`/${endpoint}`, data);
  return response.data;
};

// PUT
export const updateData = async (endpoint, id, data) => {
  const response = await API.put(`/${endpoint}/${id}`, data);
  return response.data;
};

// PATCH
export const patchData = async (endpoint, id, data) => {
  const response = await API.patch(`/${endpoint}/${id}`, data);
  return response.data;
};

// DELETE
export const deleteData = async (endpoint, id) => {
  const response = await API.delete(`/${endpoint}/${id}`);
  return response.data;
};

export default API;
