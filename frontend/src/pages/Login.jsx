import React, { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Login = () => {
  const navigate = useNavigate();
  const { setToken } = useContext(ShopContext);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${backendUrl}/api/user/login`,
        { email, password }
      );

      if (res.data.success) {
        localStorage.setItem("token", res.data.token); // ✅ persist
        setToken(res.data.token);                      // ✅ update context

        toast.success("Login successful");

        // optional redirect support
        const redirect = localStorage.getItem("redirectAfterLogin");
        localStorage.removeItem("redirectAfterLogin");

        navigate(redirect || "/");
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="input-style"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="input-style"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <p
          onClick={() => navigate("/forgot-password")}
          className="text-sm text-right cursor-pointer text-blue-600"
        >
          Forgot password?
        </p>

        <button className="w-full bg-black text-white py-2 rounded-lg mt-4">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;