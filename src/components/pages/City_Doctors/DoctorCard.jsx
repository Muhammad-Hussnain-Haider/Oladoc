import React from "react";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="w-281 h-89.25 bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 ml-24 relative p-6 mb-12">
      <div className="absolute top-12 right-12 flex flex-col gap-4">
        <button className="border w-56 px-4 py-3 text-[14px] font-semibold text-[#000066] rounded-md hover:bg-[#000066] hover:text-white">
          Video Consultation
        </button>
        <button className="border w-56 px-4 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600">
          Book Appointment
        </button>
      </div>

      <div className="flex p-4">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-20 h-20 rounded-full object-cover"
        />

        <div className="ml-4 flex-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-[22px] font-semibold text-gray-900">{doctor.name}</h2>
            {doctor.platinumDoctor && (
              <span className="bg-yellow-500 text-white text-[14px] font-medium px-2 py-1 rounded-full">
                Platinum Doctor
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2 mt-1">
            {doctor.pmdcVerified && (
              <span className="text-green-600 bg-green-100 rounded-lg px-2 py-1 text-[12px] font-medium">
                PMDC Verified
              </span>
            )}
          </div>

          <p className="text-gray-500 text-[16px] mt-1">{doctor.title}</p>
          <p className="text-gray-500 text-[16px]">{doctor.qualifications}</p>

          <div className="flex mt-4 space-x-8 text-sm text-gray-600">
            <span className="w-14">{doctor.experience} Experience</span>
            <div className="w-px h-10 bg-gray-300 opacity-70" />
            <span>
              ⭐ {doctor.rating} <br />
              ({doctor.reviews} Reviews)
            </span>
          </div>
        </div>
      </div>

      <button className="w-86 flex flex-col border border-blue-800 rounded-lg px-4 py-1 mt-6 cursor-pointer">
        <span className="text-[#000066] font-medium mb-2 flex items-start">
          Online Video Consultation
        </span>

        <div className="flex justify-between items-center">
          <span className="flex items-center text-green-600 text-sm">
            <span className="h-2 w-2 bg-green-500 rounded-full inline-block mr-1"></span>
            {doctor.available}
          </span>
          <span className="text-gray-900 font-semibold">{doctor.fee}</span>
        </div>
      </button>
    </div>
  );
};

export default DoctorCard;
