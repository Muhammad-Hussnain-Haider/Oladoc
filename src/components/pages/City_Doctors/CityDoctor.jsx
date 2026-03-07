import { useLocation } from "react-router-dom";
import CityDoctorHeader from "./CityDoctorHeader";
import { doctorPagesData } from "./doctorPagesData";
import DoctorCard from "./DoctorCard";
import { doctors } from "./doctors";

const CityDoctor = () => {
  const { pathname } = useLocation();
  const key = pathname.replace("/", "");

  const pageData = doctorPagesData[key];

  if (!pageData) return null;

  return (
    <div className="w-full bg-white px-4 py-6 md:px-8">
      <CityDoctorHeader data={pageData} />
      <div className="flex flex-col">
        {doctors.map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default CityDoctor;
