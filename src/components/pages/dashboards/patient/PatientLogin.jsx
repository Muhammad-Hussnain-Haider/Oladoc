import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../../../assets/logo.png";

const PatientLogin = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // later you can add API login logic here
    navigate("/patient/patientdashboard");
  };

  const goToSignup = () => {
    navigate("/patient/patientSignup");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md">
        
        <h2 className="text-xl font-bold mb-6 text-center text-[#000066]">
          Patient Login
        </h2>

        <form
          onSubmit={handleLogin}
          className="bg-white p-6 rounded-lg shadow-md"
        >
          <img
            src={logo}
            alt="Logo"
            className="w-24 h-auto mx-auto mb-6"
          />

          <input
            type="text"
            placeholder="e.g patient-xxxx"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <button
            type="submit"
            className="w-full bg-[#000066] text-white py-2 rounded-md cursor-pointer transition hover:bg-[#00004d]"
          >
            Login
          </button>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <span
              onClick={goToSignup}
              className="text-[#000066] font-semibold cursor-pointer hover:underline"
            >
                Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default PatientLogin;
