import React from "react";
import FooterImage1 from "../../assets/sprite.png";
import FooterImage2 from "../../assets/FooterSprite.png";
const More = () => {
  const moreItems = [
    { label: "Health Blog", link: "/blog" },
    { label: "Forum", link: "/forum" },
    { label: "For Doctors", link: "/for-doctors" },
    { label: "Pharmacy", link: "/pharmacy" },
    { label: "Labs", link: "/labs" },
    { label: "Lab Tests", link: "/lab-tests" },
    { label: "Get Fit with oladoc", link: "/fitness" },
    { label: "Get the oladoc App", link: "/app" },
  ];

  return (
    <div className=" text-white  px-6  ml-22 w-86 ">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm font-semibold mb-2">More</h3>

        <ul className="space-y-2">
          {moreItems.map((item, index) => (
            <li key={index}>
              <a
                href={item.link}
                className="text-[#BDB7B7] hover:text-white text-sm"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex  flex-col gap-1.5 mt-4 ">
          <div className="cursor-pointer ">
            <img src={FooterImage1} alt="Image" className="w-40" />
          </div >
          <div className="cursor-pointer">
            <img src={FooterImage2} alt="Image" className="w-40" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default More;
