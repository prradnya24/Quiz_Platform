import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import "./styles/index.css";
import App from "./App.jsx";
import { getToken } from "./utils/auth";

const token = getToken();
if (token) axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
