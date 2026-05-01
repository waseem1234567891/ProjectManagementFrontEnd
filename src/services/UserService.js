import api from "./Api";

class UserService {
  // Register
  static async registerUser(userData) {
    const response = await api.post("/auth/register", userData);
    return response.data;
  }

  // Login
  static async loginUser(credentials) {
    const response = await api.post("/auth/login", credentials);

    const { token, refreshToken, userId, role } = response.data;

    // store tokens ONCE here
    localStorage.setItem("token", token);
    localStorage.setItem("refreshToken", refreshToken);

    return { token, refreshToken, userId, role };
  }

  // Profile
  static async getUserProfile() {
    const response = await api.get("/user/profile");
    return response.data;
  }

  // Update profile
  static async updateUserProfile(data) {
    const response = await api.patch("/user/update-profile", data);
    return response.data;
  }

  // Workspace
  static async createWorkspace(workspaceData) {
    const response = await api.post("/user/create-workspace", workspaceData);
    return response.data;
  }

  // Password reset email
  static async sendPasswordResetEmail(email) {
    const response = await api.post("/auth/reset-password-email", { email });
    return response.data;
  }

  // Validate token
  static async validateResetToken(token) {
    const response = await api.get("/auth/reset-password", {
      params: { token },
    });
    return response.data;
  }

  // Reset password
  static async resetPassword(token, newPassword) {
    const response = await api.post("/auth/reset-password", null, {
      params: { token, newPassword },
    });
    return response.data;
  }
}

export default UserService;