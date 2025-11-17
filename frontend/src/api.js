import axios from "axios";

const API = "http://localhost:8000/api";

export const analyze = async (query) => {
  const res = await axios.get(`${API}/analyze/`, {
    params: { query },
  });
  return res.data;
};

export const uploadFile = async (file) => {
  const fd = new FormData();
  fd.append("file", file);
  return axios.post(`${API}/upload/`, fd);
};
