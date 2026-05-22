import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialEmail = location.state?.email || "";
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", { email, otp });
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || "Verification failed";
      alert(msg);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white p-8 rounded shadow text-gray-800">
        <h1 className="text-2xl font-semibold mb-6 text-gray-900">Verify OTP</h1>

        {!initialEmail && (
          <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500 mb-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        )}

        <input className="w-full border px-3 py-2 rounded text-gray-800 placeholder:text-gray-500 mb-4" type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />

        <button onClick={handleVerify} className="w-full px-4 py-2 bg-indigo-600 text-white rounded">Verify OTP</button>
      </div>
    </AuthLayout>
  );
}

export default VerifyOTP;
