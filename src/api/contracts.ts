import axios from "axios";
import { FormData } from "../types/FormData";

const API_BASE = process.env.REACT_APP_API_URL

export const createContract = async (data: FormData) => {
  const response = await axios.post(`${API_BASE}/api/contracts`, data, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};


export const getContracts = async (page = 0, size = 10, sort = "id,desc") => {
  const response = await axios.get(`${API_BASE}/api/contracts`, {
    params: { page, size, sort },
  });
  return response.data;
};

export const syncAllStatus = async () => {
  const response = await axios.post(`${API_BASE}/api/contracts/sync-all-status`);
  return response.data;
};