import React from "react";
const Company = () => {
  const menuItems = [
    { label: "Privacy Policy", link: "/privacy-policy" },
    { label: "Delivery Policy", link: "/delivery-policy" },
    { label: "Refund Policy", link: "/refund-policy" },
    { label: "Payment Terms", link: "/payment-terms" },
    { label: "Contact Us", link: "/contact-us" },
    { label: "Terms of Use", link: "/terms-of-use" },
    { label: "Cancelation Policy", link: "/cancelation-policy" },
    { label: "FAQs", link: "/faqs" },
  ];

  return (
    <div className=" text-white py-8 px-6 ">
      <div className="flex flex-col gap-2">
        <img src="FooterImg.png" alt="FooterImage" className="w-35 -ml-2 block" />
        <p className="text-sm w-88 text-[#BDB7B7] m-0">
          Book appointments with the best Doctors and Specialists such as
          Gynecologists, Skin Specialists, Child Specialists, Surgeons, etc.
          Avail test services such as MRI, CT scan, Ultrasound, X-Ray, etc. and
          Online Doctor Video Consultations all across Pakistan conveniently.
        </p>
      </div>
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm mt-4 font-sm mb-2 ">Company</h3>

        <ul className="space-y-2">
          {menuItems.map((item, index) => (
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
      </div>
    </div>
  );
};

export default Company;
