import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Mail, Lock, User, Phone, Eye, EyeOff } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const { setToken } = useContext(ShopContext);

  const backendUrl = process.env.FRONTEND_URL|| "http://localhost:5000";

  const [step, setStep] = useState("register");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  // TIMER
  useEffect(() => {
    if (step !== "otp") return;
    const interval = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // REGISTER FIXED
  const submitRegister = async (e) => {
    e.preventDefault();

    if (!form.firstName || !form.lastName || !form.email || !form.phone) {
      return toast.error("All fields are required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (form.password.length < 8) {
      return toast.error("Password must be at least 8 characters");
    }

    setIsLoading(true);

    try {
      const res = await axios.post(`${backendUrl}/api/user/register`, form);

      if (res.data.success) {
        localStorage.setItem("verifyEmail", form.email);
        toast.success("OTP sent to email");
        setStep("otp");
        setTimer(60);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error.response?.data);
      toast.error(error.response?.data?.message || "Registration failed");
    }

    setIsLoading(false);
  };

  // OTP VERIFY
  const submitOtp = async (e) => {
    e.preventDefault();

    const email = localStorage.getItem("verifyEmail");
    const otpValue = otp.join("");

    if (!email) return toast.error("Session expired");

    if (otpValue.length !== 6) {
      return toast.error("Enter complete OTP");
    }

    setIsLoading(true);

    try {
      const res = await axios.post(`${backendUrl}/api/user/verify-otp`, {
        email,
        otp: otpValue
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        toast.success("Welcome 🎉");
        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP failed");
    }

    setIsLoading(false);
  };

  const handleOtpChange = (i, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);

    if (val && i < 5) {
      document.getElementById(`otp-${i + 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen mt-16 flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-xl p-6">

        {/* HEADER */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center mx-auto mb-3">
            <User className="text-white w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-black">
            {step === "register" ? "Create Account" : "Verify OTP"}
          </h2>
          <p className="text-gray-500 text-sm">
            {step === "register"
              ? "Sign up to get started"
              : "Enter the 6-digit code sent to your email"}
          </p>
        </div>

        {step === "register" ? (
          <form onSubmit={submitRegister} className="space-y-4">

            {/* NAME */}
            <div className="flex gap-2">
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="input" required />
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className="input" required />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <Mail className="icon" />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="input input-icon" required />
            </div>

            {/* PHONE */}
            <div className="relative">
              <Phone className="icon" />
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="input input-icon" required />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="input input-icon"
                required
              />
              <span onClick={() => setShowPassword(!showPassword)} className="eye">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>

            {/* STRENGTH */}
            {form.password && (
              <div className="space-y-1">
                <div className="flex gap-1 h-1">
                  <div className={`flex-1 ${form.password.length >= 8 ? "bg-green-500" : "bg-gray-200"}`} />
                  <div className={`flex-1 ${/[A-Z]/.test(form.password) ? "bg-green-500" : "bg-gray-200"}`} />
                  <div className={`flex-1 ${/[0-9]/.test(form.password) ? "bg-green-500" : "bg-gray-200"}`} />
                </div>
                <p className="text-xs text-gray-500">
                  Use 8+ chars, uppercase & number
                </p>
              </div>
            )}

            {/* CONFIRM */}
            <input
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="input"
              required
            />

            {/* MATCH */}
            {form.confirmPassword && (
              <p className={`text-xs ${form.password === form.confirmPassword ? "text-green-600" : "text-red-500"}`}>
                {form.password === form.confirmPassword ? "Passwords match ✔" : "Passwords do not match"}
              </p>
            )}

            <button className="btn">
              {isLoading ? "Creating..." : "Register"}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <span onClick={() => navigate("/login")} className="link">
                Sign In
              </span>
            </p>

          </form>
        ) : (

          <form onSubmit={submitOtp} className="space-y-6 text-center">

            <div className="flex justify-center gap-2">
              {otp.map((d, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  value={d}
                  maxLength="1"
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  className="otp-box"
                />
              ))}
            </div>

            <p className="text-sm text-gray-500">
              Resend in {timer}s
            </p>

            <button className="btn">
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>

          </form>
        )}
      </div>

      <style>{`
        .input {
          width: 100%;
          padding: 12px;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          outline: none;
        }
        .input-icon {
          padding-left: 40px;
        }
        .input:focus {
          border-color: black;
        }
        .btn {
          width: 100%;
          padding: 12px;
          background: black;
          color: white;
          border-radius: 10px;
          font-weight: 600;
        }
        .icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: gray;
          width: 16px;
          pointer-events: none;
        }
        .eye {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: gray;
        }
        .otp-box {
          width: 45px;
          height: 45px;
          border: 1px solid #ccc;
          border-radius: 8px;
          text-align: center;
          font-size: 18px;
        }
        .otp-box:focus {
          border-color: black;
        }
        .link {
          color: black;
          cursor: pointer;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default Register;