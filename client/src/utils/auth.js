import axios from "axios";

export function setToken(token) {
  if (!token) return;
  localStorage.setItem("token", token);
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export function getToken() {
  return localStorage.getItem("token");
}

export function removeToken() {
  localStorage.removeItem("token");
  delete axios.defaults.headers.common["Authorization"];
}

export default {
  setToken,
  getToken,
  removeToken,
};
