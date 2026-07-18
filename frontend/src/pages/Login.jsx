import React, { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import {
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const navigate = useNavigate();

  const { setToken } = useContext(ShopContext);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL ||
    "http://localhost:5000";

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  // ==========================
  // Email Login
  // ==========================

  const submitHandler = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${backendUrl}/api/user/login`,
        {
          email,
          password,
        }
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.token
        );

        setToken(res.data.token);

        toast.success("Login successful!");

        const redirect =
          localStorage.getItem(
            "redirectAfterLogin"
          );

        localStorage.removeItem(
          "redirectAfterLogin"
        );

        navigate(redirect || "/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================
  // Google Login
  // ==========================

  const handleGoogleSuccess = async (
    credentialResponse
  ) => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/user/google-login`,
        {
          credential:
            credentialResponse.credential,
        }
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.token
        );

        setToken(res.data.token);

        toast.success(
          "Google Login Successful!"
        );

        const redirect =
          localStorage.getItem(
            "redirectAfterLogin"
          );

        localStorage.removeItem(
          "redirectAfterLogin"
        );

        navigate(redirect || "/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Google Login Failed"
      );
    }
  };

  const handleGoogleError = () => {
    toast.error("Google Sign In Failed");
  };

    return (
    <div className="h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-black/5 blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-gray-300/40 blur-3xl"></div>
      </div>

      <form
        onSubmit={submitHandler}
        className="relative w-full max-w-md rounded-[28px] border border-gray-200 bg-white/90 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-6 sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <img
            src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png"
            alt="Dudedice"
            className="h-14 sm:h-16 object-contain"
          />

          <p className="mt-3 text-sm text-gray-500">
            Premium Fashion For Everyone
          </p>

          <h1 className="mt-5 text-3xl font-bold text-black">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to continue shopping securely.
          </p>
        </div>

        <div className="mt-7">
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Email Address
          </label>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Password
          </label>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-12 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="text-sm font-medium text-gray-500 hover:text-black transition-colors"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-black text-white text-base font-semibold transition-all duration-300 hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <svg
                className="mr-2 h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />

                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>

              Logging In...
            </>
          ) : (
            "Sign In"
          )}
        </button>

        <div className="my-5 flex items-center">
          <div className="h-px flex-1 bg-gray-300"></div>

          <span className="mx-4 text-xs font-medium text-gray-500">
            OR
          </span>

          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            theme="outline"
            size="large"
            shape="pill"
            width="340"
            text="continue_with"
          />
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="font-semibold text-black hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>
      </form>
    </div>
  );
  };

export default Login;