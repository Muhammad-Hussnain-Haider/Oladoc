import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../../../assets/logo.png";

const AdminSignup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // later you can add API signup logic here
    navigate("/admin-login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md">
        
        {/* Title */}
        <h2 className="text-xl font-bold mb-6 text-center text-[#000066]">
          Admin Signup
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSignup}
          className="bg-white p-6 rounded-lg shadow-md"
        >
          <img
            src={logo}
            alt="Logo"
            className="w-24 h-auto mx-auto mb-6"
          />

          <input
            type="text"
            placeholder="Admin Name"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <input
            type="text"
            placeholder="Admin ID (e.g admin-xxxx)"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-[#000066]"
          />

          <button
            type="submit"
            className="w-full bg-[#000066] text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Signup
          </button>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/admin/adminlogin")}
              className="text-[#000066] font-semibold cursor-pointer hover:underline"
            >
                Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminSignup;
