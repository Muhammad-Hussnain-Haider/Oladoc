import React from "react";

const MajorCities = () => {
  const cities = [
    { label: "Karachi", link: "/city/karachi" },
    { label: "Lahore", link: "/city/lahore" },
    { label: "Islamabad", link: "/city/islamabad" },
    { label: "Rawalpindi", link: "/city/rawalpindi" },
    { label: "Multan", link: "/city/multan" },
    { label: "Peshawar", link: "/city/peshawar" },
    { label: "Gujranwala", link: "/city/gujranwala" },
    { label: "Faisalabad", link: "/city/faisalabad" },
    { label: "Sargodha", link: "/city/sargodha" },
    { label: "Bahawalpur", link: "/city/bahawalpur" },
    { label: "Quetta", link: "/city/quetta" },
    { label: "Wah Cantt", link: "/city/wah-cantt" },
    { label: "Hyderabad", link: "/city/hyderabad" },
  ];

  return (
    <div className=" text-white  px-6 py-4  w-86">
      <div className="max-w-7xl mx-auto ml-32">
        <h3 className="text-sm  font-semibold mb-2">Major Cities</h3>

        <ul className="space-y-2">
          {cities.map((city, index) => (
            <li key={index}>
              <a
                href={city.link}
                className="text-[#BDB7B7] hover:text-white text-sm"
              >
                {city.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MajorCities;
