import axios from "axios";

const API_URL = process.env.REACT_APP_SERVER_URL || "http://localhost:3000";
const TOKEN_KEY = "@sps:token";
const USER_KEY = "@sps:user";

class AuthService {
  async signIn(credentials) {
    const response = await axios.post(`${API_URL}/auth`, credentials);
    const { token, user } = response.data;

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    return response.data;
  }

  signOut() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUser() {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() {
    return Boolean(this.getToken());
  }
}

const authService = new AuthService();

export default authService;
