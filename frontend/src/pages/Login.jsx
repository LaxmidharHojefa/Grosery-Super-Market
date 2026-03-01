import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errorText, setErrorText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorText("");

    try {
      setIsSubmitting(true);
      await login({ identifier, password });
      navigate("/myaccount");
    } catch (error) {
      setErrorText(error?.response?.data?.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-[80px] max-w-[472px] mx-auto">
      <form onSubmit={handleLogin} className="bg-[#F7F7F7] w-full flex flex-col items-center justify-center rounded-[10px]">
        <img src="/assets/header/grosary.png" alt="logo" className="mt-[40px]" />

        <input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="Email / Phone No" className="mt-[40px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />
        <input type="password" value={password} placeholder="Password" onChange={(e) => setPassword(e.target.value)} className="mt-[20px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />

        {errorText && (
          <div className="mb-[12px] mt-[12px] w-full max-w-[424px] bg-red-100 text-red-700 px-[12px] py-[8px] rounded-[6px] text-sm">
            {errorText}
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className="mt-[20px] bg-[#33B44A] text-white w-[424px] h-[46px] rounded-[10px] font-medium text-[14px] disabled:opacity-70">
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <Link to="/signup" className="mt-[22px]">Forgot Password ?</Link>

        <div className="flex items-center justify-center gap-[5px] mt-[22px] bg-[#33B44A] w-full h-[48px] rounded-b-[10px]">
          <span className="text-white">Don't have an account? - </span>
          <Link to="/signup" className="text-black">Sign Up</Link>
        </div>
      </form>

      <p className="text-center mt-[13px] text-[14px]">Copyright 2022 supermarket. All rights reserved</p>
    </div>
  );
};

export default Login;


