import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import {
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const { setToken } = useContext(ShopContext);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL ||
    "http://localhost:5000";

  const [step, setStep] = useState("register");

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    ""
  ]);

  const [timer, setTimer] = useState(60);

  const [showPassword, setShowPassword] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    password: "",
    confirmPassword: ""
  });

  useEffect(() => {
    if (step !== "otp") return;

    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [step]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitRegister = async (e) => {
    e.preventDefault();

    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.gender
    ) {
      return toast.error("All fields are required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (form.password.length < 8) {
      return toast.error(
        "Password must be at least 8 characters"
      );
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${backendUrl}/api/user/register`,
        form
      );

      if (res.data.success) {
        localStorage.setItem(
          "verifyEmail",
          form.email
        );

        toast.success("OTP sent to your email");

        setStep("otp");

        setTimer(60);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed"
      );
    }

    setIsLoading(false);
  };

  const submitOtp = async (e) => {
    e.preventDefault();

    const email =
      localStorage.getItem("verifyEmail");

    const otpValue = otp.join("");

    if (!email)
      return toast.error("Session expired");

    if (otpValue.length !== 6) {
      return toast.error(
        "Enter complete OTP"
      );
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${backendUrl}/api/user/verify-otp`,
        {
          email,
          otp: otpValue
        }
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.token
        );

        setToken(res.data.token);

        toast.success("Welcome 🎉");

        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "OTP failed"
      );
    }

    setIsLoading(false);
  };

  const handleOtpChange = (
    index,
    value
  ) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {
      document
        .getElementById(`otp-${index + 1}`)
        ?.focus();
    }
  };

  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4 flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-black/5 blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-gray-300/40 blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md rounded-[28px] border border-gray-200 bg-white/90 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-xl">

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
            {step === "register"
              ? "Create Account"
              : "Verify OTP"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            {step === "register"
              ? "Create your account to start shopping with Dudedice."
              : "Enter the 6-digit verification code sent to your email."}
          </p>
        </div>
        {step === "register" && (
  <form onSubmit={submitRegister} className="mt-8">

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          First Name
        </label>

        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="First Name"
          required
          className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Last Name
        </label>

        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Last Name"
          required
          className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
        />
      </div>
    </div>

    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Email Address
      </label>

      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
        />
      </div>
    </div>

    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Phone Number
      </label>

      <div className="relative">
        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          required
          className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
        />
      </div>
    </div>

    {/* Gender */}

    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Gender
      </label>

      <select
        name="gender"
        value={form.gender}
        onChange={handleChange}
        required
        className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Password
      </label>

      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          required
          className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-12 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>

      {form.password && (
        <>
          <div className="mt-3 flex gap-1">
            <div
              className={`h-1 flex-1 rounded ${
                form.password.length >= 8
                  ? "bg-green-500"
                  : "bg-gray-200"
              }`}
            ></div>

            <div
              className={`h-1 flex-1 rounded ${
                /[A-Z]/.test(form.password)
                  ? "bg-green-500"
                  : "bg-gray-200"
              }`}
            ></div>

            <div
              className={`h-1 flex-1 rounded ${
                /[0-9]/.test(form.password)
                  ? "bg-green-500"
                  : "bg-gray-200"
              }`}
            ></div>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Use at least 8 characters with one uppercase
            letter and one number.
          </p>
        </>
      )}
    </div>

    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Confirm Password
      </label>

      <input
        type="password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm your password"
        required
        className="h-12 w-full rounded-xl border border-gray-300 px-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
      />
    </div>

    {form.confirmPassword && (
      <p
        className={`mt-2 text-sm ${
          form.password === form.confirmPassword
            ? "text-green-600"
            : "text-red-500"
        }`}
      >
        {form.password === form.confirmPassword
          ? "Passwords match ✓"
          : "Passwords do not match"}
      </p>
    )}

    <button
      type="submit"
      disabled={isLoading}
      className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-black text-white text-base font-semibold transition-all duration-300 hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading
        ? "Creating Account..."
        : "Create Account"}
    </button>

    <div className="mt-6 text-center">
      <p className="text-sm text-gray-500">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="font-semibold text-black hover:underline"
        >
          Sign In
        </button>
      </p>
    </div>

  </form>
)}
{step === "otp" && (
  <form onSubmit={submitOtp} className="mt-8">

    <div className="flex justify-center gap-2 sm:gap-3">
      {otp.map((digit, index) => (
        <input
          key={index}
          id={`otp-${index}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) =>
            handleOtpChange(index, e.target.value)
          }
          className="h-12 w-12 rounded-xl border border-gray-300 text-center text-lg font-semibold outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5 sm:h-14 sm:w-14"
        />
      ))}
    </div>

    <p className="mt-5 text-center text-sm text-gray-500">
      Resend OTP in{" "}
      <span className="font-semibold text-black">
        {timer}s
      </span>
    </p>

    <button
      type="submit"
      disabled={isLoading}
      className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-black text-white text-base font-semibold transition-all duration-300 hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isLoading
        ? "Verifying OTP..."
        : "Verify OTP"}
    </button>

    <div className="mt-6 text-center">
      <button
        type="button"
        onClick={() => {
          setStep("register");
          setOtp(["", "", "", "", "", ""]);
        }}
        className="text-sm font-semibold text-black hover:underline"
      >
        ← Back to Registration
      </button>
    </div>

  </form>
)}

      </div>
    </div>
  );
};

export default Register;