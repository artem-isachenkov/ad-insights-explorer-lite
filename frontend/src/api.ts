import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const getPosts = () => axios.get(`${API_BASE}/posts`);
export const getAnomalies = () => axios.get(`${API_BASE}/anomalies`);
export const getSummary = () => axios.get(`${API_BASE}/summary`);
