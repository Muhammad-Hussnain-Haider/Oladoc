import homeicon from "../../../assets/homeicon.png";
import React, { useState, useEffect } from "react";

const RotatingText = ({ texts }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [texts]);

  return (
<span className="bg-[rgba(255,158,21,0.2)] rounded font-bold text-[14px] flex items-center px-2 gap-">
  <img src={homeicon} alt="icon" className="w-8" />
  {texts[currentIndex]}
</span>

  );
};

export default RotatingText;
