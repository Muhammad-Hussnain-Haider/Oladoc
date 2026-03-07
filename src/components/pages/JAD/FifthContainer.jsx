import React, { useState } from "react";
import arrowIcon from "../../../assets/up-right-arrow.png";

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Dentist",
  "Gynecologist",
  "Orthopedic Surgeon",
  "Neurologist",
  "Pediatrician",
  "Psychiatrist",
  "ENT Specialist",
  "Ophthalmologist",
  "Urologist",
  "Gastroenterologist",
  "Pulmonologist",
  "Nephrologist",
  "Endocrinologist",
  "Oncologist",
  "Radiologist",
  "Anesthesiologist",
  "Rheumatologist",
  "Pathologist",
  "Plastic Surgeon",
  "General Surgeon",
  "Physiotherapist",
  "Nutritionist",
];

const FifthContainer = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-[#000066] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-white text-[32px] font-semibold">
            Are you a top doctor?
          </h2>

          <p className="text-white text-[20px] font-sans">
            Join thousands of other doctors who are using oladoc to take their
            practice to the next level.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="group mx-auto flex items-center gap-2 bg-[#FF9E15] text-[14px] rounded-lg text-white px-8 py-3 hover:bg-[#e88d12] transition"
          >
            <span>I want a demo</span>
            <img
              src={arrowIcon}
              alt="Arrow icon"
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="flex flex-col absolute bg-[#fefefe] border border-gray-300 rounded-xl w-full max-w-100 p-10 mx-auto animate-fadeIn font-sans text-[13.6px] text-[#232426] outline-none">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-1 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              &times;
            </button>

            <p className="text-sm text-black text-center mb-6">
              Please drop your name and number below. Our Digital Health expert
              will contact you shortly to schedule a demo.
            </p>

            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none border-gray-400 placeholder:text-[14px] placeholder:text-gray-600"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none border-gray-400 placeholder:text-[14px] placeholder:text-gray-600"
              />
              <input
                type="tel"
                placeholder="Phone number e.g 0321XXXXXXX"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none border-gray-400 placeholder:text-[14px] placeholder:text-gray-600"
              />
              <input
                type="text"
                placeholder="City"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none border-gray-400 placeholder:text-[14px] placeholder:text-gray-600"
              />
              <select className="w-full border rounded-lg px-4 py-2 focus:outline-none border-gray-400 placeholder:text-[14px] placeholder:text-gray-600">
                <option value="">Select specialization</option>
                {specializations.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full bg-[#FF9E15] text-white py-2 rounded-lg  transition mt-4"
              >
                Get demo
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FifthContainer;
