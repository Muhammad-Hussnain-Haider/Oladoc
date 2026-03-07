import React from "react";
import sm1 from "../../assets/sm-icon1.png";
import sm2 from "../../assets/sm-icon2.png";
import sm3 from "../../assets/sm-icon3.png";
import sm4 from "../../assets/sm-icon4.png";
import sm5 from "../../assets/sm-icon5.png";
import sm6 from "../../assets/sm-icon6.png";
import sm7 from "../../assets/sm-icon7.png";

const FooterBottom = () => {
  return (
    <div className="border-t border-gray-700 mt-5 pt-6 text-semibold text-gray-300 flex flex-col md:flex-row justify-between items-center">
      <div className="text-center md:text-left  ">
        <p className="m-0">
          Copyright © 2015 - 2025{" "}
          <span className="text-[#FF9E15]">
            MediConnect Services, a subsidiary of MyDoctor Inc
          </span>{" "}
          - All Rights Reserved
        </p>
        <p className="m-0">
          Reproduction of material from any <span>oladoc.com</span> pages
          without permission is strictly prohibited.
        </p>
      </div>

      <div className="text-center md:text-right mt-2 md:mt-0 flex items-center gap-5 ">
        <span className="text-white text-[15px]">Connect with us</span>
        <ul className="flex space-x-2 mt-1 justify-center md:justify-end">
          <li><img src={sm1} alt="Twitter" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm2} alt="Facebook" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm3} alt="Instagram" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm4} alt="YouTube" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm5} alt="Mail" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm6} alt="LinkedIn" className="w-6 h-6 cursor-pointer" /></li>
          <li><img src={sm7} alt="TikTok" className="w-6 h-6 cursor-pointer" /></li>
        </ul>
      </div>
    </div>
  );
};

export default FooterBottom;
