import axios from "axios";

// Base URL for your Spring Boot backend
const API_BASE_URL = "http://localhost:8585/auth"; // change to your backend URL

class UserService {
  // Register a new user
  static async registerUser(userData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/register`, userData);
      return response.data;
    } catch (error) {
      console.error("Registration error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Login user (example)
 static async loginUser(credentials) {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, credentials);

    const { token, userId, role } = response.data;

    return { token, userId, role };
  } catch (error) {
    console.error("Login error:", error);
    throw error.response ? error.response.data : error;
  }
}


  // Example: Get user profile
  static async getUserProfile(userId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Get profile error:", error);
      throw error.response ? error.response.data : error;
    }
  }
}

export default UserService;
