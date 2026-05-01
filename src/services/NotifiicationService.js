import axios from "axios";

const API = "http://localhost:8585/api";

export default {
  getAll: (userId) => {
    const token = localStorage.getItem("token");

    return axios.get(`${API}/notifications`, {
      params: { userId },
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(r => r.data);
  },

  markRead: (id) => {
    const token = localStorage.getItem("token");

    return axios.put(`${API}/notifications/${id}/read`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
};