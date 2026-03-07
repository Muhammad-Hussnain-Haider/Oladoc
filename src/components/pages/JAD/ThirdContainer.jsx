import React from "react";
import bullet from "../../../assets/bullet.png";
import THImg from "../../../assets/ThirdContainerImg.png";

const benefits = [
  {
    text: "Create and view patient files on the go",
    icon: bullet,
  },
  {
    text: "Manage patients at multiple times",
    icon: bullet,
  },
  {
    text: "Never lose patient history again",
    icon: bullet,
  },
];

const ThirdContainer = () => {
  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto ">
        <div className="flex flex-col lg:flex-row items-center  px-22 ">
          
          <img
            src={THImg}
            alt="Third container image"
            className="w-full max-w-md lg:max-w-lg object-contain"
          />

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

        </div>
      </div>
    </div>
  );
};

export default ThirdContainer;
