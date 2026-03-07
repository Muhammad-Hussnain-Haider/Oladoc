import React from "react";

const TopHospitals = () => {
  const hospitals = [
    { label: "Doctors Hospital", link: "/hospital/doctors-hospital" },
    { label: "Hameed Latif Hospital", link: "/hospital/hameed-latif" },
    { label: "National Hospital", link: "/hospital/national-hospital" },
    { label: "Fatima Memorial Hospital", link: "/hospital/fatima-memorial" },
    {
      label: "Omar Hospital & Cardiac Centre",
      link: "/hospital/omar-hospital",
    },
    { label: "Ali Medical Centre", link: "/hospital/ali-medical" },
    { label: "Shifa International Hospital", link: "/hospital/shifa" },
    {
      label: "Quaid-e-Azam International Hospital",
      link: "/hospital/quaid-e-azam",
    },
    {
      label: "Advanced International Hospital",
      link: "/hospital/advanced-international",
    },
    { label: "Maroof International Hospital", link: "/hospital/maroof" },
    { label: "South City Hospital", link: "/hospital/south-city" },
    {
      label: "Dr. Ziauddin Hospital (North Nazimabad)",
      link: "/hospital/ziauddin",
    },
    { label: "Park Lane Hospital", link: "/hospital/park-lane" },
    {
      label: "National Medical Centre",
      link: "/hospital/national-medical-centre",
    },
    {
      label: "Liaquat National Hospital & Medical College",
      link: "/hospital/liaquat-national",
    },
  ];

  return (
    <div className=" text-white py-4 px-6 w-96">
      <div className="max-w-7xl mx-auto ml-8">
        <h3 className="text-sm  font-semibold mb-2">Top Hospitals</h3>

        <ul className="space-y-2">
          {hospitals.map((hospital, index) => (
            <li key={index}>
              <a
                href={hospital.link}
                className="text-[#BDB7B7] hover:text-white text-sm"
              >
                {hospital.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TopHospitals;
