import axios from "axios";

// Axios instance
const api = axios.create({
  baseURL: "http://localhost:8585",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

class EpicService {
  

  // CREATE EPIC
  static async createEpic(workspaceId, data,token) {
    const res = await api.post(
      `/workspace/${workspaceId}/epics`,
      data
    );
    return res.data;
  }

  // GET EPICS
  static async getEpics(workspaceId) {
    const res = await api.get(
      `/workspace/${workspaceId}/epics`
    );
    return res.data;
  }

  // ASSIGN ISSUE TO EPIC
  static async assignEpic(workspaceId, issueId, epicId) {
    const res = await api.patch(
      `/workspace/${workspaceId}/issues/${issueId}/epic`,
      null,
      {
        params: { epicId }
      }
    );
    return res.data;
  }

}

export default EpicService;