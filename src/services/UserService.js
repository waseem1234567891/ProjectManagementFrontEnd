import axios from "axios";

// Base URL for your Spring Boot backend
const API_BASE_URL = "http://localhost:8585/auth"; // auth endpoints
const API_BASE_URL_USER = "http://localhost:8585/user"; // user endpoints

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

  // Login user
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

  // Get user profile
  static async getUserProfile(token) {
    try {
      const response = await axios.get(`${API_BASE_URL_USER}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      console.error("Get profile error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Update user profile
  static async updateUserProfile(data, token) {
    try {
      const response = await axios.patch(`${API_BASE_URL_USER}/update-profile`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Update profile error:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Send password reset email
  static async sendPasswordResetEmail(email) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/reset-password-email`,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to send reset email:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Validate reset token
  static async validateResetToken(token) {
    try {
      const response = await axios.get(`${API_BASE_URL}/reset-password`, {
        params: { token },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to validate token:", error);
      throw error.response ? error.response.data : error;
    }
  }

  // Reset password
  static async resetPassword(token, newPassword) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/reset-password`,
        null,
        { params: { token, newPassword } }
      );
      return response.data;
    } catch (error) {
      console.error("Password reset error:", error);
      throw error.response ? error.response.data : error;
    }
  }

 // Create a new workspace
  static async createWorkspace(workspaceData, token) {
    try {
      const response = await axios.post(
        `${API_BASE_URL_USER}/create-workspace`,
        workspaceData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to create workspace:", error);
      throw error.response ? error.response.data : error;
    }
  }

}

export default UserService;
