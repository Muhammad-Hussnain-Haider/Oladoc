import React from "react";
import LocationIcon from "../../assets/Location.png";

export default function SFD_Modal({
  open,
  setOpen,
  searchTerm,
  setSearchTerm,
  filteredspecialties,
  filteredcities,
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
        className="relative flex-1 max-w-3xl w-[90%] max-h-[90vh] bg-white rounded-md p-6 flex flex-col"
        onClick={handleModalClick}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-5 w-8 h-6 flex items-center justify-center rounded-full text-2xl font-bold text-[#6B7479] cursor-pointer"
        >
          ×
        </button>

        <div className="flex flex-col gap-2">
          <h2 className="text-[16px] font-semibold text-[#232426] text-center">
            Search for Doctors
          </h2>

          <div className="space-y-2">
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 h-12">
              <img
                src={LocationIcon}
                alt="Location"
                className="w-5 h-5 text-gray-400 mr-3"
              />
              <input
                type="search"
                placeholder="Islamabad"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm focus:outline-none placeholder-gray-500 placeholder:text-[15px]"
              />
              <button
                onClick={() => alert(`Detect location for ${searchTerm}`)}
                className="ml-2 h-full px-3 text-[15px] font-semibold text-blue-950 bg-[#f3f2f7] rounded-[3.2px] border-l border-[#dee2e6] flex items-center cursor-pointer hover:bg-gray-200"
              >
                <i className="fa-solid fa-location-crosshairs mr-1"></i>
                Detect
              </button>
            </div>

            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 h-12">
              <i className="fa-solid fa-magnifying-glass text-gray-400 mr-3 shrink-0"></i>
              <input
                type="search"
                placeholder="Eye Specialist"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm focus:outline-none placeholder-gray-500 placeholder:text-[15px]"
              />
            </div>
          </div>

          {(filteredspecialties?.length > 0 || filteredcities?.length > 0) && (
            <div className="flex-1 mt-2 border border-gray-200 rounded-md max-h-74 overflow-y-auto">
              <ul>
                {filteredspecialties?.map((specialty, index) => (
                  <li
                    key={`specialty-${index}`}
                    className="flex items-center border-b border-gray-200 cursor-pointer px-3 py-2 gap-3"
                  >
                    <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full shrink-0">
                      <i className="fa-solid fa-magnifying-glass text-gray-400"></i>
                    </div>
                    <span>{specialty.name}</span>
                  </li>
                ))}

                {filteredcities?.map((city, index) => (
                  <li
                    key={`city-${index}`}
                    className="flex items-center border-b border-gray-200 cursor-pointer px-3 py-2 gap-3"
                  >
                    <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full shrink-0">
                      <i className="fa-solid fa-location-dot text-gray-400"></i>
                    </div>
                    <span>{city.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
