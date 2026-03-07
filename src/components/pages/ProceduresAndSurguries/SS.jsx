import React from "react";

import SS2 from "../../../assets/SS2.png";
import SS3 from "../../../assets/SS3.png";
import SS4 from "../../../assets/SS4.png";
import SS5 from "../../../assets/SS5.png";
import SS6 from "../../../assets/SS6.png";
import SS7 from "../../../assets/SS7.png";
import SS8 from "../../../assets/SS8.png";
import SS9 from "../../../assets/SS9.png";
import SS10 from "../../../assets/SS10.png";
import SS11 from "../../../assets/SS11.png";
import SS12 from "../../../assets/SS12.png";
import SS13 from "../../../assets/SS13.png";
import SS14 from "../../../assets/SS14.png";
import SS15 from "../../../assets/SS15.png";
import SS16 from "../../../assets/SS16.png";
import SS17 from "../../../assets/SS17.png";
import SS18 from "../../../assets/SS18.png";
import SS19 from "../../../assets/SS19.png";
import SS20 from "../../../assets/SS20.png";
import SS21 from "../../../assets/SS21.png";
import SS22 from "../../../assets/SS22.png";
import SS23 from "../../../assets/SS23.png";
import SS24 from "../../../assets/SS24.png";
import SS25 from "../../../assets/SS25.png";
import SS26 from "../../../assets/SS26.png";
import SS27 from "../../../assets/SS27.png";
import SS28 from "../../../assets/SS28.png";
import SS29 from "../../../assets/SS29.png";
import SS30 from "../../../assets/SS30.png";
import SS31 from "../../../assets/SS31.png";
import SS32 from "../../../assets/SS32.png";
import SS33 from "../../../assets/SS33.png";
import SS34 from "../../../assets/SS34.png";
import SS35 from "../../../assets/SS35.png";
import SS36 from "../../../assets/SS36.png";
import SS37 from "../../../assets/SS37.png";
import SS38 from "../../../assets/SS38.png";
import SS39 from "../../../assets/SS39.png";
import SS40 from "../../../assets/SS40.png";
import SS41 from "../../../assets/SS41.png";
import SS42 from "../../../assets/SS42.png";
import SS43 from "../../../assets/SS43.png";
import SS44 from "../../../assets/SS44.png";
import SS45 from "../../../assets/SS45.png";
import SS46 from "../../../assets/SS46.png";
import SS47 from "../../../assets/SS47.png";

const surgicalSpecialties = [
  { name: "Liposuction", image: SS2 },
  { name: "Rhinoplasty (Cosmetic Nose Surgery)", image: SS3 },
  { name: "LASIK Eye Surgery", image: SS4 },
  { name: "Hair Transplant", image: SS5 },
  { name: "Caesarean (C-Section)", image: SS6 },
  { name: "IVF", image: SS7 },
  { name: "Penile Implants", image: SS8 },
  { name: "Anal Fissure Treatment", image: SS9 },
  { name: "Vasectomy", image: SS10 },
  { name: "Hernia Surgery", image: SS11 },
  { name: "Circumcision", image: SS12 },
  { name: "Fistula", image: SS13 },
  { name: "Cataract Eye Surgery", image: SS14 },
  { name: "Renal (Kidney) Transplant", image: SS15 },
  { name: "Hysterectomy", image: SS16 },
  { name: "Double Chin Treatment", image: SS17 },
  { name: "Mastectomy", image: SS18 },
  { name: "Gynecomastia / Man boobs surgery", image: SS19 },
  { name: "Hymenoplasty", image: SS20 },
  { name: "Breast Augmentation", image: SS21 },
  { name: "IUI", image: SS22 },
  { name: "Percutaneous Nephrolithotomy (PCNL)", image: SS23 },
  { name: "Breast Surgery", image: SS24 },
  { name: "Root Canal", image: SS25 },
  { name: "CO2 Fractional Laser", image: SS26 },
  { name: "Dental Implants", image: SS27 },
  { name: "Nephrectomy", image: SS28 },
  { name: "Varicocele Microsurgery (Varicocelectomy)", image: SS29 },
  { name: "ACL Reconstruction Surgery", image: SS30 },
  { name: "Knee Replacement Surgery", image: SS31 },
  { name: "Piles Surgery", image: SS32 },
  { name: "Hip Replacement Surgery", image: SS33 },
  { name: "Spinal Surgery", image: SS34 },
  { name: "Tonsillectomy", image: SS35 },
  { name: "Appendectomy", image: SS36 },
  { name: "Cyst Removal Under Local Anesthesia", image: SS37 },
  { name: "TURP", image: SS38 },
  { name: "Hydrocele Surgery (Hydrocelectomy)", image: SS39 },
  { name: "Lithotripsy", image: SS40 },
  { name: "Open Heart Surgery", image: SS41 },
  { name: "Tummy Tuck Surgery", image: SS42 },
  { name: "Liver Transplant", image: SS43 },
  { name: "Operation Of Gall Bladder", image: SS44 },
  { name: "Heart Transplant", image: SS45 },
  { name: "Prostatectomy", image: SS46 },
  {
    name: "Laser Treatment for Urinary Stones (Laser Lithotripsy)",
    image: SS47,
  },
];

export default function SS() {
  return (
    <div className="ml-24 mb-12">
      <h2 className=" text-[22px] font-semibold text-[#232426] w-154">
        Specializing in surgical expertise for over 50 health issues.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-2 mt-8 w-200">
        {surgicalSpecialties.map((spec, index) => (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer mt-4 ml-6"
          >
            <div className="w-18 h-18 flex items-center justify-center rounded-full overflow-hidden bg-gray-100 shadow-lg">
              <img
                src={spec.image}
                alt={spec.name}
                className="w-12 h-12 object-contain"
              />
            </div>

            <p className="mt-2 text-[13px] text-[#232426] text-center">
              {spec.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
