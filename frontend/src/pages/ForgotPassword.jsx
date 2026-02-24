import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const [email, setEmail] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${backendUrl}/api/user/forgot-password`,
        { email }
      );

      if (res.data.success) {
        toast.success("Reset link sent to email");
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Failed to send reset email");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          className="input-style"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button className="w-full bg-black text-white py-2 rounded-lg">
          Send Reset Link
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;