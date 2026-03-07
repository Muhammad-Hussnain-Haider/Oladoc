import React, { useState, useRef, useEffect } from "react";
import DoctorLogin from "../authentication/doctors/DoctorLogin";
import DoctorSignup from "../authentication/doctors/DoctorSignup";
import { useNavigate } from "react-router-dom";

const HeaderButton = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex gap-3 mr-3 relative">
      <button className="px-4 py-2 bg-white rounded-lg border border-black-1 text-[#000066] cursor-pointer text-[14px]">
        <i className="fa-solid fa-phone mr-2 text-[13px] text-[#000066]"></i>
        02138140600
      </button>

      <button
        onClick={() => navigate("/for-doctors")}
        className="px-4 py-2 bg-[#ff9e15] text-black rounded transition cursor-pointer text-[14px]"
      >
        Join as Doctor
      </button>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="px-4 py-2 bg-[#000066] text-white rounded transition cursor-pointer text-[14px] font-semibold"
        >
          Login/SignUp
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-34 bg-white border shadow-lg z-10">
            <button
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => {
                setShowLoginModal(true);
                setShowDropdown(false);
              }}
            >
              Doctor
            </button>
            <button
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => {
                navigate("/patient/patientlogin");
              }}
            >
              Patient
            </button>
            <button
              onClick={() => {
                setShowDropdown(false);
                navigate("/admin/adminlogin");
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-100" target="_blank" rel="noopener noreferrer"
            >
              Admin
            </button>
          </div>
        )}
      </div>

      {showLoginModal && (
        <DoctorLogin
          closeModal={() => setShowLoginModal(false)}
          openSignupModal={() => setShowSignupModal(true)}
        />
      )}

      {showSignupModal && (
        <DoctorSignup closeModal={() => setShowSignupModal(false)} />
      )}
    </div>
  );
};

export default HeaderButton;
