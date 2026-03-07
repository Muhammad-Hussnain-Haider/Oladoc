import React from 'react'
import BDIIcon from "../../../assets/Booking Assistance Img.png";
import NAIIcon from "../../../assets/Need Advice Img.png";

const Card = () => {
  return (
    <div className="flex flex-col gap-6 -mt-135 ml-255 sticky top-6 ">
     <div className="bg-white border border-gray-300 shadow-md text-center w-58 h-64 p-4">
        <img
          src={BDIIcon}
          alt="Booking Assistance"
          className="mx-auto w-40 "
        />
        <h2 className="font-semibold mb-1">Booking Assistance</h2>
        <p className="text-gray-500 mb-2">Call us</p>
        <button className="bg-blue-900 text-white w-full px-3 py-2 rounded text-[14px]">
          Islamabad
        </button>
      </div>

 
      <div className="bg-white border border-gray-300 shadow-md text-center w-58 h-64 p-4">
        <img
          src={NAIIcon}
          alt="Need Advice"
          className="mx-auto w-40 "
        />
        <h2 className="font-semibold mb-1">Need Advice</h2>
        <p className="text-gray-500 mb-2">from a doctor</p>
        <button className="bg-blue-900 text-white px-4 py-2 rounded w-full text-[14px]">
          Ask a Question
        </button>
      </div>
    </div>
  )
}

export default Card
