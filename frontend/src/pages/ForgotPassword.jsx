import React,{useState} from "react";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";
import {Mail,Send,ArrowLeft} from "lucide-react";

const ForgotPassword=()=>{
const backendUrl=import.meta.env.VITE_BACKEND_URL||"http://localhost:5000";
const navigate=useNavigate();

const[email,setEmail]=useState("");
const[isLoading,setIsLoading]=useState(false);
const[isSent,setIsSent]=useState(false);

const submitHandler=async(e)=>{
e.preventDefault();
setIsLoading(true);
try{
const res=await axios.post(`${backendUrl}/api/user/forgot-password`,{email});
if(res.data.success){
setIsSent(true);
toast.success("Reset link sent to your email!");
}else{
toast.error(res.data.message);
}
}catch(error){
toast.error(error.response?.data?.message||"Failed to send reset email");
}finally{
setIsLoading(false);
}
};

return(
<div className="min-h-screen mt-16 flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4 py-10 overflow-hidden relative">
<div className="absolute inset-0 overflow-hidden">
<div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-black/5 blur-3xl"></div>
<div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-gray-300/40 blur-3xl"></div>
</div>

<div className="relative w-full max-w-md rounded-[28px] border border-gray-200 bg-white/90 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-6 sm:p-10">

{!isSent?(
<form onSubmit={submitHandler}>
<div className="flex flex-col items-center text-center">
<img src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png" alt="Dudedice" className="h-14 sm:h-16 object-contain"/>
<p className="mt-3 text-sm text-gray-500">Premium Fashion For Everyone</p>
<h1 className="mt-6 text-3xl font-bold text-black">Forgot Password?</h1>
<p className="mt-2 text-sm text-gray-500">Enter your email address and we'll send you a password reset link.</p>
</div>

<div className="mt-8">
<label className="mb-2 block text-sm font-semibold text-gray-700">Email Address</label>
<div className="relative">
<Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-12 pr-4 text-sm outline-none transition-all duration-300 focus:border-black focus:ring-4 focus:ring-black/5"
/>
</div>
</div>

<button
type="submit"
disabled={isLoading}
className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-black text-white text-base font-semibold transition-all duration-300 hover:bg-zinc-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
>
{isLoading?(
<>
<svg className="mr-2 h-5 w-5 animate-spin" viewBox="0 0 24 24">
<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
</svg>
Sending...
</>
):(
<>
<Send className="mr-2 h-5 w-5"/>
Send Reset Link
</>
)}
</button>
</form>
):(
<div className="text-center">
<img src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png" alt="Dudedice" className="h-14 sm:h-16 mx-auto object-contain"/>
<p className="mt-3 text-sm text-gray-500">Premium Fashion For Everyone</p>

<div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
<Mail className="h-10 w-10 text-green-600"/>
</div>

<h2 className="mt-6 text-3xl font-bold text-black">Check Your Email</h2>

<p className="mt-3 text-sm text-gray-500">
We've sent a password reset link to
</p>

<p className="mt-2 break-all text-base font-semibold text-black">
{email}
</p>

<p className="mt-5 text-sm text-gray-500">
Didn't receive the email?
<button
type="button"
onClick={()=>setIsSent(false)}
className="ml-1 font-semibold text-black hover:underline"
>
Try Again
</button>
</p>
</div>
)}

<button
type="button"
onClick={()=>navigate("/login")}
className="mt-8 flex w-full items-center justify-center text-sm font-medium text-gray-500 transition-colors hover:text-black"
>
<ArrowLeft className="mr-2 h-4 w-4"/>
Back to Login
</button>

</div>
</div>
);
};

export default ForgotPassword;