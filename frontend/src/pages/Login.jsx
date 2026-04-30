import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import { FaGoogle } from 'react-icons/fa'


const Login = () => {

  const [currentState,setCurrentState]=useState('Login')
  const {backendUrl,token,setToken,navigate} =useContext(ShopContext)

  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')

  const onSubmitHandler=async(event)=>{
    event.preventDefault();
      try {
          if(currentState==='Sign Up'){
              const response=await axios.post(backendUrl+'/api/user/register',{name,email,password})
              // console.log(response.data)
              if(response.data.success){
                  setToken(response.data.token)
                  localStorage.setItem('token',response.data.token)
              }    
              else{
                  toast.error(response.data.message)
              }          
          }
          else{
              const response= await axios.post(backendUrl+'/api/user/login',{email,password})
              if(response.data.success){
                setToken(response.data.token)
                localStorage.setItem('token',response.data.token)
                toast.success(response.data.message)
              }
              else{
                toast.error(response.data.message)
              }

          }

      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }
  }


  useEffect(() => {
  if (token) {
    // Check if redirect url exists in localStorage
    const redirectUrl = localStorage.getItem("redirectAfterLogin");

    if (redirectUrl) {
      navigate(redirectUrl);
      localStorage.removeItem("redirectAfterLogin");
    } else {
      navigate("/");
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, [token]);


  return (
    <div className=' px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw]'>

    <form onSubmit={onSubmitHandler} className=' flex flex-col items-center w-[90%] sm:max-w-96 m-auto gap-4 text-gray-800'>
        <div className=' inline-flex items-center gap-2 mb-2 mt-10'>
            <p className=' text-3xl '>{currentState}</p>
            <hr className=' border-none h-[1.5px] w-8 bg-gray-800'/>
        </div>
        {
          currentState==='Login'?'':<input type=' text' onChange={(e)=>setName(e.target.value)} value={name} className=' w-full px-3 py-2 border border-gray-800' placeholder=' Name' required/>
        }
 
        <input onChange={(e)=>setEmail(e.target.value)} value={email} type=' email' className=' w-full px-3 py-2 border border-gray-800' placeholder=' Email' required/>
        <input onChange={(e)=>setPassword(e.target.value)} value={password} type=' password' className=' w-full px-3 py-2 border border-gray-800' placeholder=' Password' required/>
        <div className=' w-full flex justify-between text-sm mt-[-8px]'>
          
          
             {
                 currentState==='Login'?<p className=' cursor-pointer' onClick={() => navigate('/forgot-password')}>Forgot your password?</p>:''
               }

        </div>
            {
              currentState==='Login'?
              <p onClick={()=>setCurrentState('Sign Up')} className=' cursor-pointer underline '>Don't have an Account? Create an Account</p>:
              <p onClick={()=>setCurrentState('Login')} className=' cursor-default underline'>Already have an Account? Login Here</p>
            }

            {/* <p className=' flex items-center gap-2'>Continue with Google<span className=' text-green-700'><FaGoogle/></span>  </p> */}

        <button className=' bg-black text-white px-8 py-2 mt-4'>{currentState==='Login'?'Sign In':'Sign Up'}</button>

    </form>


    </div>
  )
}

export default Login