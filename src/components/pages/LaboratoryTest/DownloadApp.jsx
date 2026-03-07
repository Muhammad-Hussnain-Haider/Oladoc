import React from "react";
import phoneMockup from "../../../assets/phone.webp";
import FooterImage1 from "../../../assets/sprite.png";
import FooterImage2 from "../../../assets/FooterSprite.png";

const DownloadApp = () => {
  return (
    <section className="w-full bg-white py-2">
      <div className="max-w-7xl mx-auto px-6 flex  items-center gap-10 justify-center">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-semibold text-gray-700">
            Download the <span className="text-[#000066]">oladoc App</span>
          </h1>

          <p className="mt-6 text-gray-500 text-[20px]  mx-auto">
            Download oladoc app today and avail exclusive <br />
            health discounts.
          </p>

          <div className="flex items-center gap-4 mt-10 justify-center">
            <a href="https://play.google.com/store/apps/details?id=com.mediconnect.oladoc&hl=en">
              <img
                src={FooterImage2}
                alt="App Store"
                className="h-14 w-auto cursor-pointer"
              />
            </a>
            <a href="https://apps.apple.com/pk/app/oladoc-the-health-app/id1343718442?ls=1&mt=8">
              <img
                src={FooterImage1}
                alt="Google Play"
                className="h-14 w-auto cursor-pointer"
              />
            </a>
          </div>
        </div>

        <div>
          <img
            src={phoneMockup}
            alt="Oladoc App"
            className="h-155.5 w-81.25 drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
