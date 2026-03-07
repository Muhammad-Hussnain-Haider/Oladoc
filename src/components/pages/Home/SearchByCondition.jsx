import React from "react";
import { useNavigate } from "react-router-dom";
import SBC1 from "../../../assets/SBC1.png";
import SBC2 from "../../../assets/SBC2.png";
import SBC3 from "../../../assets/SBC3.png";
import SBC4 from "../../../assets/SBC4.png";
import SBC5 from "../../../assets/SBC5.png";
import SBC6 from "../../../assets/SBC6.png";
import SBC7 from "../../../assets/SBC7.png";

const conditions = [
  { name: "Fever", image: SBC1 },
  { name: "Heart Attack", image: SBC2 },
  { name: "Pregnancy", image: SBC3 },
  { name: "High Blood Pressure", image: SBC4 },
  { name: "Piles", image: SBC5 },
  { name: "Diarrhea", image: SBC6 },
  { name: "Acne", image: SBC7 },
];

export default function SearchByCondition() {
  const navigate = useNavigate();
  return (
    <div className="w-full py-4">
      <div className="max-w-7xl mx-auto px-14">
        <div className="flex justify-between items-center py-4">
          <h2 className="text-xl font-semibold text-[#232426]">
            Search doctor by condition
          </h2>

          <button
            onClick={() => navigate("/SBC_modal")}
            className="underline font-semibold text-[#000066] cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-y-6 mt-4">
          {conditions.map((condition, index) => (
            <div
              key={index}
              className="flex flex-col items-center cursor-pointer"
            >
              <div className="w-22 h-22 rounded-full flex items-center justify-center overflow-hidden shadow-sm bg-gray-100">
                <img
                  src={condition.image}
                  alt={condition.name}
                  className="object-contain w-16 h-16"
                />
              </div>

              <p className="mt-2 text-[14px] text-[#232426] text-center w-full leading-tight">
                {condition.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
