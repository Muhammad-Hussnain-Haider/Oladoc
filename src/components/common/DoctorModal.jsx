import React from "react";

export default function DoctorModal({
  open,
  setOpen,
  searchTerm,
  setSearchTerm,
  filteredDoctors,
}) {
  if (!open) return null;

  const handleOverlayClick = () => setOpen(false);
  const handleModalClick = (e) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(35,36,38,0.5)]"
      onClick={handleOverlayClick}
    >
      <div
        className="relative flex-1 max-w-3xl w-[90%] max-h-[90vh] bg-white rounded-xl px-8 py-4"
        onClick={handleModalClick}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-2 w-8 h-6 flex items-center justify-center rounded-full text-2xl font-bold text-[#6B7479] cursor-pointer"
        >
          ×
        </button>

        <div className="pb-3 mb-4 flex flex-col">
          <h2 className="text-[16px] font-semibold text-[#232426] text-center mb-4">
            Search for Doctors
          </h2>
          <input
            type="search"
            placeholder="Search for specialization"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none placeholder-gray-500"
          />
        </div>

        <div className="overflow-y-auto max-h-[60vh]">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doc, index) => (
                <div key={index} className="flex">
                  <div className="flex border border-gray-300 p-2 rounded-lg md:w-66 cursor-pointer items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-[12px] ml-2">{doc.name}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 mt-4">
                No doctors found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
