import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      alert(res.data.message);
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || "Registration failed";
      alert(msg);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white p-8 rounded shadow text-gray-800">
        <h1 className="text-2xl font-semibold mb-6 text-gray-900">Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500" type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />

          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />

          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Register</button>
            <Link to="/login" className="text-sm text-indigo-600">Already have an account?</Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}

export default Register;
