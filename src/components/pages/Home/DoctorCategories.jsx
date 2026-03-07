import React, { useState } from "react";
import { doctors } from "../../../data/doctors";
import DoctorModal from "../../common/DoctorModal";

export default function DoctorCategories() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <div className="w-full py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14">
          <div className="flex justify-between items-center py-4">
            <h2 className="text-xl font-semibold text-[#232426]">
              Consult best doctors online
            </h2>
            <button
              onClick={() => setOpen(true)}
              className="underline font-semibold text-[#000066] cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-y-6 mt-4">
            {doctors.slice(0, 14).map((doc, index) => (
              <div
                key={index}
                className="flex flex-col items-center cursor-pointer"
             
              >
                <div className="w-22 h-22 rounded-full overflow-hidden shadow-sm bg-white">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 text-[14px] text-[#232426] text-center">
                  {doc.name}
                </p>
               
              </div>
            ))}
          </div>
        </div>
      </div>

      <DoctorModal
        open={open}
        setOpen={setOpen}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredDoctors={filteredDoctors}
      />
    </>
  );
}
