import React, { useRef, useEffect } from "react";
import Logo from "../../../assets/Logo.png";

export default function DoctorSignup({ closeModal }) {
  const modalRef = useRef(null);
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
        className="relative w-full max-w-3xl bg-white rounded-md shadow-2xl mx-4 p-6 "
      >
        <button
          onClick={closeModal}
          className="absolute top-1 right-3 text-2xl text-gray-500 hover:text-gray-700 transition"
        >
          &times;
        </button>

        <div className="flex flex-col items-center ">
          <img src={Logo} alt="Logo" className="w-24 object-contain " />
        </div>

        <p className="text-sm text-gray-600 mb-2 text-start">
          Please provide your details to create an account.
        </p>

        <form className="space-y-3">
          <div className="flex flex-col md:flex-row md:space-x-3">
            <input
              type="text"
              name="title"
              placeholder="Mr./Ms./Dr./Prof."
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px] mb-3 md:mb-0"
            />
            <input
              type="text"
              name="signup_name"
              placeholder="Name"
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15]placeholder:text-[#696d71] placeholder:text-[13px] "
            />
          </div>

          <div className="flex flex-col md:flex-row md:space-x-3">
            <input
              type="text"
              name="signup_phone"
              placeholder="eg. 03001234567"
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px] mb-3 md:mb-0"
            />
            <input
              type="text"
              name="signup_email"
              placeholder="Email"
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px]"
            />
          </div>

          <div className="flex flex-col md:flex-row md:space-x-3">
            <input
              type="password"
              name="signup_password"
              placeholder="Password"
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px] mb-3 md:mb-0"
            />
            <input
              type="text"
              name="signup_city"
              placeholder="City"
              className="w-full md:flex-1 h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px]"
            />
          </div>

          <select
            name="signup_specialization"
            className="w-full h-11 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff9e15] placeholder:text-[#696d71] placeholder:text-[13px]"
          >
            <option value="">Select specialization</option>
            <option value="74">Bariatric Surgeon</option>
            <option value="82">Cardiac Surgeon</option>
            <option value="14">Dentist</option>
            <option value="15">Dermatologist</option>
          </select>

          <div className="flex items-center space-x-4 mt-2">
            <label className="text-sm font-semibold">Gender:</label>
            <label className="flex items-center space-x-1 text-sm gap-1.5">
              <input type="radio" name="gender" value="Male" /> Male
            </label>
            <label className="flex items-center space-x-1 text-sm gap-1.5">
              <input type="radio" name="gender" value="Female" /> Female
            </label>
          </div>

          <p className="text-[14px] text-gray-500 mt-2">
            By signing up, you agree to oladoc's{" "}
            <a
              href="https://oladoc.com/terms-of-use"
              target="_blank"
              className="text-[#000066] hover:underline"
            >
              Terms of use
            </a>{" "}
            and{" "}
            <a
              href="https://oladoc.com/privacy-policy"
              target="_blank"
              className="text-[#000066] hover:underline"
            >
              Privacy Policy
            </a>
          </p>

          <button
            type="submit"
            className="w-full h-12 bg-[#ff9e15] text-white font-semibold rounded-lg hover:opacity-95 transition mt-2"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
