import React from "react";
import bullet from "../../../assets/bullet.png";
import SCImg from "../../../assets/SecondContainerImg.png";

const benefits = [
  {
    text: "Expand your digital footprint",
    icon: bullet,
  },
  {
    text: "Takes 5 minutes to publish your profile",
    icon: bullet,
  },
  {
    text: "Let millions of patients find you",
    icon: bullet,
  },
];

const sideImage = {
  src: SCImg,
  alt: "Second container image",
};

const SecondContainer = () => {
  return (
    <div className="w-full bg-[#f3f3f5] py-2">
      <div className="max-w-6xl mx-auto px-18">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-20">
          <div className="space-y-3">
            {benefits.map((item, index) => (
              <div key={index} className="flex ml-18 gap-3">
                <img
                  src={item.icon}
                  alt="bullet icon"
                  className="mt-1 w-4 h-4"
                />
                <p className="text-lg text-black">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <img
              src={sideImage.src}
              alt={sideImage.alt}
              className="w-full max-w-md lg:max-w-lg object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondContainer;
