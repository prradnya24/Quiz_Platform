import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { setToken } from "../utils/auth";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      setToken(res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");
      navigate("/dashboard");
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || "Login failed";
      alert(msg);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white p-8 rounded shadow text-gray-800">
        <h1 className="text-2xl font-semibold mb-6 text-gray-900">Login</h1>

        <form onSubmit={handleLogin} className="space-y-3">
          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />

          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Login</button>
            <Link to="/" className="text-sm text-indigo-600">New User?</Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}

export default Login;
