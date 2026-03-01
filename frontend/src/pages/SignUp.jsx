import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    gender: "Other",
    address: "",
  });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    try {
      setIsSubmitting(true);
      await signup(formData);
      navigate("/myaccount");
    } catch (error) {
      setFormError(error?.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-[80px] max-w-[472px] mx-auto">
      <form onSubmit={handleSubmit} className="bg-[#F7F7F7] w-full flex flex-col items-center justify-center rounded-[10px]">
        <img src="/assets/header/grosary.png" alt="logo" className="mt-[40px]" />

        <input type="text" name="firstName" value={formData.firstName} placeholder="First Name" onChange={handleChange} className="mt-[40px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />
        <input type="text" name="lastName" value={formData.lastName} placeholder="Last Name" onChange={handleChange} className="mt-[20px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />
        <input type="email" name="email" value={formData.email} placeholder="Email" onChange={handleChange} className="mt-[20px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />
        <input type="tel" name="phoneNumber" value={formData.phoneNumber} placeholder="Phone No" onChange={handleChange} className="mt-[20px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />
        <input type="password" name="password" value={formData.password} placeholder="Password" onChange={handleChange} className="mt-[20px] max-w-[424px] w-full h-[46px] bg-white pl-[15px] rounded-[10px] border border-[#3A3A3A] focus:outline-none" required />

        {formError && (
          <div className="mb-[12px] mt-[12px] w-full max-w-[424px] bg-red-100 text-red-700 px-[12px] py-[8px] rounded-[6px] text-sm">
            {formError}
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className="mt-[20px] bg-[#33B44A] text-white w-[424px] h-[46px] rounded-[10px] font-medium text-[14px] cursor-pointer disabled:opacity-70">
          {isSubmitting ? "Creating account..." : "Sign Up"}
        </button>

        <Link to="/login" className="mt-[22px]">Forgot Password ?</Link>

        <div className="flex items-center justify-center gap-[5px] mt-[22px] bg-[#33B44A] w-full h-[48px] rounded-b-[10px]">
          <span className="text-white">I have an account? - </span>
          <Link to="/login" className="text-black">Sign In</Link>
        </div>
      </form>

      <p className="text-center mt-[13px] text-[14px]">Copyright 2022 supermarket. All rights reserved</p>
    </div>
  );
};

export default SignUp;


