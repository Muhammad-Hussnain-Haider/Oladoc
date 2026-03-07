import React from "react";
import bullet from "../../../assets/bullet.png";
import FCImg from "../../../assets/FourthContainerImg.png";

const benefits = [
  {
    text: "Manage your calendar effortlessly and efficiently",
    icon: bullet,
  },
  {
    text: "View all your appointments in one place",
    icon: bullet,
  },
  {
    text: "Send automated reminders to patients to reduce no-shows",
    icon: bullet,
  },
];

const sideImage = {
  src: FCImg,
  alt: "Fourth container image",
};

const FourthContainer = () => {
  return (
    <div className="w-full bg-[#f3f3f5] py-2">
      <div className="max-w-6xl mx-auto px-12">
        <div className="flex flex-col lg:flex-row items-center ">
          <div className="space-y-3">
            {benefits.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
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

export default FourthContainer;
