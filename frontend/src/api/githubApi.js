import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const searchGithub = async (type, text) => {
  const response = await axios.post(`${API_BASE}/search`, {
    type,
    text,
  });
  return response.data;
};
