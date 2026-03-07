import React, { useState } from "react";
import doctorImg from "../../../assets/HomePageImage.png";
import RotatingText from "./RotatingText";

const HomeContent = () => {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    console.log("City:", city, "Query:", search);
  };

  return (
    <section className="bg-banner-gradient relative flex items-center gap-30 rounded-[25px] mt-6 mb-7.5 p-0 pl-13 min-h-85.25 flex-col md:flex-row text-white max-w-6xl mx-auto">
      <div className="flex-1">
        <h1 className="text-[45px] md:text-5xl font-semibold mb-4 leading-13">
          Find and Book the <br />{" "}
          <span className="text-[#FF9E15]">Best Doctors</span> near you
        </h1>
        <p className="flex items-center mb-6 gap-2 h-8 ">
          <RotatingText
            texts={[
              "9M+ tele-consultations ",
              "50M+ Patient Served ",
              "25k+ Doctors ",
            ]}
          />
        </p>
        <div className="flex w-full relative ">
          <div className="flex items-center border border-[#dee2e6] rounded-l-[3px] bg-white w-76">
            <input
              type="text"
              placeholder="Islamabad"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className=" px-5 py-4 text-gray-800 text-sm outline-none bg-white  placeholder:text-[16px] placeholder:text-gray-600 "
            />

            <button
              onClick={() => alert(`Detect location for ${city}`)}
              className=" absolute left-50 top-1/2 -translate-y-1/2  h-[75%] px-3 py-1 text-[15px]  font-semibold  text-blue-950 bg-[#f3f2f7] rounded-[3.2px] border-l border-[#dee2e6] flex items-center cursor-pointer hover:bg-gray-200 "
            >
              <i className="fa-solid fa-location-crosshairs mr-1 "></i>
              Detect
            </button>
          </div>

          <div className="flex items-center border border-[#dee2e6] rounded-r-[3px] bg-white w-110">
            <input
              type="text"
              placeholder="Doctors, Hospitals, Conditions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3  text-gray-800 text-sm outline-none bg-white placeholder:text-[16px] placeholder:text-gray-600"
            />

            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-[#ff9e15] text-black text-[18px] border-l border-[#dee2e6]
                 rounded-sm hover:bg-[#ffb144]  font-semibold mr-2"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <img
          src={doctorImg}
          alt="Doctor"
          className="absolute w-[322px] h-[382px] right-8 bottom-0 "
        />
      </div>
    </section>  );
};

export default HomeContent;
