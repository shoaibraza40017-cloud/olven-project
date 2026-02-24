import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const [step, setStep] = useState("register"); // register | otp
  const [userId, setUserId] = useState("");
  const [otp, setOtp] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // REGISTER → SEND OTP
  const submitRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${backendUrl}/api/user/register`,
        form
      );

      if (res.data.success) {
        toast.success("OTP sent to email");
        setUserId(res.data.userId);
        setStep("otp");
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Registration failed");
    }
  };

  // VERIFY OTP
  const submitOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${backendUrl}/api/user/verify-otp`,
        { userId, otp }
      );

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        toast.success("Registration successful");
        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("OTP verification failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        {step === "register" ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Create Account
            </h2>

            <form onSubmit={submitRegister} className="space-y-3">
              <input name="firstName" placeholder="First Name" className="input-style" onChange={handleChange} required />
              <input name="lastName" placeholder="Last Name" className="input-style" onChange={handleChange} required />
              <input name="email" type="email" placeholder="Email" className="input-style" onChange={handleChange} required />
              <input name="phone" placeholder="Phone" className="input-style" onChange={handleChange} required />
              <input name="password" type="password" placeholder="Password" className="input-style" onChange={handleChange} required />
              <input name="confirmPassword" type="password" placeholder="Confirm Password" className="input-style" onChange={handleChange} required />

              <button className="w-full bg-black text-white py-2 rounded-lg">
                Register
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Verify OTP
            </h2>

            <form onSubmit={submitOtp} className="space-y-3">
              <input
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="input-style text-center tracking-widest"
                required
              />

              <button className="w-full bg-black text-white py-2 rounded-lg">
                Verify OTP
              </button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Register;