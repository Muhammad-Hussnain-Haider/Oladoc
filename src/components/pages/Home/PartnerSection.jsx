import React, { useState } from "react";

export default function PartnerSection() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full flex flex-col items-center py-12 px-4 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Our Esteemed Partners
      </h2>

      <p className="text-gray-700 mb-6 max-w-xl">
        Avail exclusive partnership benefits for your brand, clients, and employees.
      </p>

      <button
        onClick={() => setOpen(true)}
        className="bg-[#0b1460] text-[22px] text-white font-semibold py-3 px-6 rounded-md hover:bg-[#0a1050] transition"
      >
        Partner with oladoc
      </button>

      
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(35,36,38,0.5)]">
          <div className="bg-white rounded-lg w-100 max-w-md p-6 relative -mt-8">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              &times;
            </button>

            <h3 className="text-xl font-semibold mb-4 text-start text-[#000066]">Partner with oladoc</h3>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name(e.g Muhammad Hassam)"
                className="border border-gray-300 rounded-md p-3 focus:outline-none text-[12px] placeholder:text-[12px]"
              />
              <input
                type="email"
                placeholder="Company name(e.g oladoc)"
                className="border border-gray-300 rounded-md p-3 focus:outline-none text-[12px] placeholder:text-[12px]"
              />
              <input
                type="password"
                placeholder="Contact number(e.g +92300xxxxxxx)"
                className="border border-gray-300 rounded-md p-3 focus:outline-none text-[12px] placeholder:text-[12px]"
              />
              <input
                type="email"
                placeholder="Your Email(e.g hassam@gmail.com)"
                className="border border-gray-300 rounded-md p-3 focus:outline-none text-[12px] placeholder:text-[12px]"
              />

              <button
                type="submit"
                className="bg-[#000066] text-white font-semibold py-3 rounded-md hover:bg-[#0a1050] transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
