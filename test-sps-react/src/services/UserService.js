import axios from "axios";

import AuthService from "./AuthService";

const api = axios.create({
  baseURL: process.env.REACT_APP_SERVER_URL || "http://localhost:3000",
});

api.interceptors.request.use((config) => {
  const token = AuthService.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

class UserService {
  async list() {
    const response = await api.get("/users");
    return response.data;
  }

  async get(id) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  }

  async create(data) {
    const response = await api.post("/users", data);
    return response.data;
  }

  async delete(id) {
    await api.delete(`/users/${id}`);
  }

  async update(id, data) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  }
}

const userService = new UserService();

export default userService;
