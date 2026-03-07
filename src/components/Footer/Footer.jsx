import React from "react";
import Company from "./Company";
import MajorCities from "./MajorCities";
import TopHospitals from "./TopHospitals";
import LabTests from "./LabTests";
import More from "./More";
import FooterSupport from "./FooterSupport";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="bg-[#222] text-white py-8">
      <div className="max-w-7xl mx-auto px-10">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          <Company />
          <MajorCities />
          <TopHospitals />
          <div>
            <LabTests />
            <More />
          </div>
        </div>

        <FooterSupport />
        <FooterBottom />
      </div>
    </footer>
  );
}
