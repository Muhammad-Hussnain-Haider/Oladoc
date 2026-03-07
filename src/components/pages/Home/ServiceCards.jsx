import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DoctorModal from "../../common/DoctorModal";
import SFD_Modal from "../../common/SFD_Modal";
import { doctors } from "../../../data/doctors";
import { specialties } from "../../../data/specialties";

import SC1 from "../../../assets/SC1.webp";
import SC2 from "../../../assets/SC2.png";
import SC3 from "../../../assets/SC3.png";
import SC4 from "../../../assets/SC4.png";
import SC5 from "../../../assets/SC5.png";

const cards = [
  {
    title: "Consult Online Now",
    desc: "Instantly connect with Specialists through Video call.",
    badge: "39 Doctors Online Now",
    image: SC1,
    badgeStyle: "bg-[#ff9e15] text-black",
    imageStyle: "object-contain w-35 mt-4",
    imageBg: "bg-[rgba(96,96,255,0.16)]",
  },
  {
    title: "In-Clinic Appointments",
    desc: "Book an In-Person visit to doctor's clinic.",
    image: SC2,
    imageStyle: "object-cover w-44 mt-5",
    imageBg: "bg-[rgba(255,200,200,0.4)]",
  },
  {
    title: "Laboratory Tests",
    desc: "Avail Exclusive discounts on lab tests.",
    image: SC3,
    imageStyle: "object-contain w-54 mt-6",
    imageBg: "bg-[rgba(200,255,200,0.45)]",
    path: "/laboratory",
  },
  {
    title: "Procedures & Surgeries",
    desc: "Plan your surgeries at discounted rates.",
    image: SC4,
    imageStyle: "object-cover w-50 mt-2",
    imageBg: "bg-[rgba(255,255,200,0.45)]",
    path: "/surgeries",
  },
  {
    title: "Medicines",
    desc: "Know your medicines better",
    image: SC5,
    imageStyle: "object-contain w-54 mt-5",
    imageBg: "bg-[rgba(200,200,255,0.4)]",
    path: "/medicines",
  },
];

export default function ServiceCards() {
  const navigate = useNavigate();
  const [doctorModalOpen, setDoctorModalOpen] = useState(false);
  const [sfdModalOpen, setSfdModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredspecialties = specialties.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  return (
    <>
      <div className="max-w-7xl mx-auto px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-items-center gap-4">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => {
                if (card.title === "Consult Online Now") {
                  setDoctorModalOpen(true);
                } else if (card.title === "In-Clinic Appointments") {
                  setSfdModalOpen(true);
                } else if (card.path) {
                  navigate(card.path);
                }
              }}
              className="flex flex-col rounded-xl shadow-[1px_2px_1px_0_rgba(0,0,0,0.1)] cursor-pointer hover:shadow-md transition-all w-54 h-64 bg-white"
            >
              <div
                className={`relative w-full flex items-center justify-center overflow-hidden rounded-t-xl ${card.imageBg}`}
              >
                {card.badge && (
                  <div
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 text-[13px] font-semibold py-2 px-4 w-full text-center ${card.badgeStyle}`}
                  >
                    {card.badge}
                  </div>
                )}
                <img
                  src={card.image}
                  className={card.imageStyle}
                  alt={card.title}
                />
              </div>
              <div className="flex-1 p-4 flex flex-col justify-center">
                <h3 className="font-semibold text-[16px]">{card.title}</h3>
                <p className="text-[12px]">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DoctorModal
        open={doctorModalOpen}
        setOpen={setDoctorModalOpen}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredDoctors={filteredDoctors}
      />

      <SFD_Modal
        open={sfdModalOpen}
        setOpen={setSfdModalOpen}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredspecialties={filteredspecialties}
      />
    </>
  );
}
