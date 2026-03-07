import React, { useState } from "react";
import MedicinesList from "./MedicinesList";
import medicinesDataA from "../../../data/medicineDataA";
import medicinesDataB from "../../../data/medicinesDataB";
import medicinesDataC from "../../../data/medicinesDataC";
import medicinesDataD from "../../../data/medicinesDataD";
import medicinesDataE from "../../../data/medicinesDataE";
import medicinesDataF from "../../../data/medicinesDataF";
import medicinesDataG from "../../../data/medicinesDataG";
import medicinesDataH from "../../../data/medicinesDataH";
import medicinesDataI from "../../../data/medicinesDataI";
import medicinesDataJ from "../../../data/medicinesDataJ";
import medicinesDataK from "../../../data/medicinesDataK";
import medicinesDataL from "../../../data/medicinesDataL";
import medicinesDataM from "../../../data/medicinesDataM";
import medicinesDataN from "../../../data/medicinesDataN";
import medicinesDataO from "../../../data/medicinesDataO";
import medicinesDataP from "../../../data/medicinesDataP";
import medicinesDataQ from "../../../data/medicinesDataQ";
import medicinesDataR from "../../../data/medicinesDataR";
import medicinesDataS from "../../../data/medicinesDataS";
import medicinesDataT from "../../../data/medicinesDataT";
import medicinesDataU from "../../../data/medicinesDataU";
import medicinesDataV from "../../../data/medicinesDataV";
import medicinesDataW from "../../../data/medicinesDataW";
import medicinesDataX from "../../../data/medicinesDataX";
import medicinesDataY from "../../../data/medicinesDataY";
import medicinesDataZ from "../../../data/medicinesDataZ";
const allMedicines = {
  A: medicinesDataA,
  B: medicinesDataB,
  C: medicinesDataC,
  D: medicinesDataD,
  E: medicinesDataE,
  F: medicinesDataF,
  G: medicinesDataG,
  H: medicinesDataH,
  I: medicinesDataI,
  J: medicinesDataJ,
  K: medicinesDataK,
  L: medicinesDataL,
  M: medicinesDataM,
  N: medicinesDataN,
  O: medicinesDataO,
  P: medicinesDataP,
  Q: medicinesDataQ,
  R: medicinesDataR,
  S: medicinesDataS,
  T: medicinesDataT,
  U: medicinesDataU,
  V: medicinesDataV,
  W: medicinesDataW,
  X: medicinesDataX,
  Y: medicinesDataY,
  Z: medicinesDataZ,
};

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const MedicinesPage = () => {
  const [selectedLetter, setSelectedLetter] = useState("A");

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <nav className="flex gap-4 text-[18px] text-gray-500 mb-6 ml-14">
        Home &gt;
        <span className="text-[18px]">Medicines</span> &gt;
        <span className="text-[#000066] font-semibold">{selectedLetter}</span>
      </nav>

      <div className="flex gap-32">
        <div className="mb-6 ml-14 leading-8">
          <h1 className="text-2xl font-semibold mb-2">Medicines A-Z</h1>
          <p className="text-gray-600 text-xl mb-1">
            Browse from our wide catalog of verified medicines.
          </p>
          <p className="text-gray-600 text-xl">
            Find your medicine by either searching by name or a letter.
          </p>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap gap-3 w-186  mt-4">
            {letters.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`px-4 py-2 border rounded transition text-[#000066] font-semibold ${
                  selectedLetter === letter
                    ? "bg-[#000066] text-white"
                    : "bg-white border-gray-300 hover:border-[#000066]"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="relative w-182 ">
            <i className="fa-solid fa-magnifying-glass absolute text-[18px] top-8.5 transform -translate-y-1/2 text-gray-400 left-8"></i>
            <input
              type="text"
              placeholder="Type a Medicine (e.g panadol)"
              className="w-full h-16 pl-16 rounded-full border bg-white border-gray-300 text-gray-500 placeholder-gray-400 placeholder:text-[18px] focus:outline-none"
            />
          </div>
        </div>
      </div>
      <MedicinesList medicines={allMedicines[selectedLetter]} />
    </div>
  );
};

export default MedicinesPage;
