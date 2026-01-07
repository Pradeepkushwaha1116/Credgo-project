import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios  from "axios";

export default function Login() {
  const navigate =useNavigate();

  const [data, setData] = useState({loginid:"", password:""});
  const [msg, setMsg]=useState("");

  const handleChange = (e)=> {
    setData({ ...data,[e.target.name]:e.target.value});
  };

  const submitForm = async () =>{
    try{
      const res = await axios.post(
        "http://127.0.0.1:8000/CredGoMenu/v1/login/",
        data
      );

      localStorage.setItem("access",res.data.access);
      localStorage.setItem("refresh",res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");

      setMsg("Login Successful")

    }catch(err){
             console.log(err);

    // Handle undefined response (network error)
    const errorMsg = err.response?.data?.msg || "Something went wrong";

    setMsg("Error: " + errorMsg);
  }
      
    };
  
  return (
    <div className="w-full h-screen bg-[#d8fddc] flex items-center justify-center">
      <div className="w-[85%] max-w-4xl h-[550px] bg-white rounded-2xl shadow-2xl flex">

        {/* LEFT SECTION */}
        <div className="w-1/2 bg-[#e0f8e4] rounded-l-2xl  p-10 flex flex-col justify-center">
        <p>Payout</p>
          <h2 className="text-3xl font-semibold text-gray-800 drop-shadow-md">
            Mutliple Product with High Payout
            {/* <span className="text-[#3fae53] font-bold">CREDGO</span> */}
          </h2>
          <p className="mt-6 text-gray-600 leading-6">We offer a range of financial products-</p>
          <p className=" text-gray-600 leading-6">Savings accounts, Dmat accounts, loans, credit cards, insurance, and high-paying surveys</p>

          {/* <p className="mt-6 text-gray-600 leading-6">
            Your trusted partner for secure digital access.<br />
            Sign in to continue.
          </p> */}
        </div>

        {/* RIGHT SECTION (LOGIN FORM) */}
        <div className="w-1/2 flex flex-col justify-center px-12">
          <h1 className="text-2xl font-semibold text-gray-800">
            Sub-Admin  Login Portal
          </h1>
            <p className="mt-3 text-gray-600 justify-center leading-6">Please enter your credentials to access the dashboard</p>

          {/* USERNAME */}
          <div className="mt-6">
            <label className="text-gray-600">Login Id</label>
            <div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg focus-within:ring-2 focus-within:ring-green-300">
              <FaUser className="text-gray-500 mr-3" />
              <input
                name="loginid"
                type="text"
                placeholder="Enter your username"
                className="w-full bg-transparent outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mt-5">
            <label className="text-gray-600">Password</label>
            <div className="flex items-center bg-gray-100 mt-1 px-3 py-2 rounded-lg focus-within:ring-2 focus-within:ring-green-300">
              <FaLock className="text-gray-500 mr-3" />
              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                className="w-full bg-transparent outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* REMEMBER ME + FORGOT PASSWORD */}
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-gray-600">Remember me</span>
            </div>
          <Link to="/forgate-password" className="text-indigo-600 hover:underline">
            Forgot Password?
          </Link>
          </div>

          {/* CONTINUE BUTTON */}
          <button onClick={submitForm} className="w-full bg-[#3bcf60] text-white py-3 rounded-xl mt-6 shadow-lg hover:bg-[#31b552] transition-all">
            Continue
          </button>
        </div>
          <p className="mt-3 text-center text-green-600">{msg}</p>
      </div>
    </div>
  );
}
