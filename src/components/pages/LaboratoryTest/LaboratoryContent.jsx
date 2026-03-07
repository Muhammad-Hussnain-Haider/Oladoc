import React, { useState } from "react";
import doctorImg from "../../../assets/HomePageImage.png";

const LaboratoryContent = () => {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    console.log("Query:", search);
  };

  return (
    <section className="bg-banner-gradient relative flex items-center  rounded-[25px] mt-6 mb-7.5 p-0 pl-13 min-h-85.25 flex-col md:flex-row text-white max-w-6xl mx-auto">
      <div className="flex-1">
        <h1 className="text-[45px] md:text-5xl font-semibold mb-4 leading-13">
          Find and Book <br /> <span className="text-[#FF9E15]">Labs</span> near
          you
        </h1>

        <div className="flex w-full relative ">
          <div className="flex items-center mt-5 border border-[#dee2e6] rounded-[3px] bg-white w-150">
            <input
              type="text"
              placeholder="Search for Tests, Labs, etc."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-5 py-4 text-gray-800 text-sm outline-none bg-white placeholder:text-[16px] placeholder:text-gray-600 "
            />

            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-[#ff9e15] text-black text-[18px] border-l border-[#dee2e6]
                rounded-sm hover:bg-[#ffb144] font-semibold mr-2"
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
          className="absolute w-80.5 h-95.5 right-8 bottom-0"
        />
      </div>
    </section>
  );
};

export default LaboratoryContent;
