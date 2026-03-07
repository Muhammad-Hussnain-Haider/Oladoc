import React from "react";
import bullet from "../../../assets/bullet.png";
import downloadIcon from "../../../assets/download-icon.png";
import arrowIcon from "../../../assets/up-right-arrow.png";
import phonesIcon from "../../../assets/phones.png";

const FirstContainer = () => {
  const benefits = [
    {
      text: "Let millions of patients find you",
      icon: bullet,
    },
    {
      text: "Get more appointments through online bookings",
      icon: bullet,
    },
    {
      text: "Create and view patient records from anywhere",
      icon: bullet,
    },
    {
      text: "Manage your schedule efficiently",
      icon: bullet,
    },
  ];

  return (
    <>
      <div className=" bg-[#000066] w-full h-153.5 p-8">
        <div>
          <div className="text-center leading-16">
            <h2 className="text-[#ffffff] text-[48px]">
              Make your practice perfect.
            </h2>
            <p className="text-[#ffffff] text-[22px] font-sans">
              Download my
              <span className="text-[#FF9E15]">Practice</span>
              <span className="text-[16px]"> by oladoc</span> now to manage and
              grow your practice
            </p>
          </div>

          <div className="flex items-center justify-center gap-18">
            <div className="mt-8">
              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 mb-4 text-white"
                >
                  <img src={item.icon} alt="bullet" className="mt-1" />
                  <p className="text-[18px]">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="w-px h-38 bg-white opacity-80" />
            <div className="flex flex-col gap-3">
              <button className="flex justify-between items-center bg-[#FF9E15] text-[14px] rounded-lg text-white border p-3 w-66  cursor-pointer">
                <span>Download myPractice</span>
                <img
                  src={downloadIcon}
                  className="w-5 h-5 transition-colors duration-300 "
                  alt="DownloadIcon"
                />
              </button>

              <button className="flex justify-between items-center bg-[#000066] text-[14px] rounded-lg text-[#ffffff] border border-white p-3 w-66 hover:bg-white hover:text-[#000066] cursor-pointer">
                <span>Request a demo</span>
                <img
                  src={arrowIcon}
                  className="w-4 h-4 transition-colors duration-300 group-hover:text-[#000066]"
                  alt="ArrowIcon"
                />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center ">
            <img
              src={phonesIcon}
              alt="phoneicon"
              className="h-62 min-h-45  max-w-full "
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default FirstContainer;
