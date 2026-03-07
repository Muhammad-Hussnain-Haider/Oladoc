import React from "react";
import labmedicalequipment from "../../../assets/lab-medical-equipment.svg";
import labfirstaidkit from "../../../assets/lab-first-aid-kit.svg";
import labcallbannericon1 from "../../../assets/lab-call-banner-icon1.svg"
const HelpBanner = () => {
  return (
    <div className="relative w-298 h-56.75 ml-24 mx-auto bg-[#FFE4BD] rounded-2xl  md:px-12 py-12 flex flex-col items-center justify-center text-center overflow-hidden mb-12">
      <img
        src={labmedicalequipment}
        alt="lab-medical-equipment"
        className="absolute h-28 w-28 -left-0.5 bottom-0.5  opacity-90 pointer-events-none"
      />
      <img
        src={labfirstaidkit}
        alt="lab-first-aid-kit"
        className="absolute w-20 h-20 left-28 top-0.5  opacity-90 pointer-events-none"
      />
      <img
        src={labcallbannericon1}
        alt="labcallbannericon1"
        className="absolute w-[160] h-[160] right-0 top-8  opacity-90 pointer-events-none"
      />
      <h2 className="text-xl md:text-3xl font-semibold text-[#000066]">
        Need Help in Finding Lab Tests?
      </h2>

      <p className="mt-2 text-[#000066] text-lg md:text-xl max-w-xl">
        Our team will guide you to find the right test for you
      </p>

      <button className="mt-6 inline-flex items-center gap-3 bg-[#000066] text-white px-6 py-3 rounded-lg cursor-pointer  transition">
        <i className="fa-solid fa-phone"></i>
        0518151800
      </button>
    </div>
  );
};

export default HelpBanner;
