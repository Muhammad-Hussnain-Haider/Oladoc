import React, { useRef, useEffect } from "react";
import Logo from "../../../assets/Logo.png";
import { useNavigate } from "react-router-dom";

export default function DoctorLogin({ closeModal, openSignupModal }) {
  const modalRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        closeModal();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeModal]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(35,36,38,0.5)]">
      <div
        ref={modalRef}
        className="relative max-w-md  bg-white rounded-md shadow-xl w-full h-96 mx-4"
      >
        <button
          onClick={closeModal}
          className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          &times;
        </button>

        <div className="px-6 pt-8 flex flex-col">
          <div className="flex justify-center mb-2">
            <img src={Logo} alt="Logo" className="w-25" />
          </div>

          <p className="text-[14px] text-[#696d71] mb-2 text-start">
            Please provide login credentials below.
          </p>

          <form className="space-y-3">
            <input
              type="text"
              placeholder="Email or Mobile number"
              className="w-full h-10 px-3 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px]"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full h-10 px-3 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px]"
            />

            <div className="text-right">
              <a href="#" className="text-sm text-[#000066] ">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full h-11 bg-[#ff9e15] text-white text-[15px] font-semibold rounded hover:opacity-90 transition"
              onClick={() => navigate("/doctordashboard")}
            >
              Login
            </button>
          </form>

          <div className="mt-2 text-start">
            <p
              onClick={() => {
                closeModal();
                openSignupModal();
              }}
              className="text-[13.5px] text-[#000066] cursor-pointer "
            >
              Don't have an account? Sign Up
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
