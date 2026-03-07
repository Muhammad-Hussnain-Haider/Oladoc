import DoctorsColumn from "./DoctorsColumn";
import {
  doctorsLahore,
  doctorsKarachi,
  doctorsIslamabad,
  doctorsOtherCities,
} from "../../../data/doctorsData";

const DoctorsSection = () => {
  return (
    <section className="bg-[rgba(96,96,255,0.03)] py-10">
      <div className="w-306 mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <DoctorsColumn title="Doctors in Lahore" items={doctorsLahore} />
          <DoctorsColumn title="Doctors in Karachi" items={doctorsKarachi} />
          <DoctorsColumn title="Doctors in Islamabad" items={doctorsIslamabad} />
          <DoctorsColumn title="Doctors in Other Cities" items={doctorsOtherCities} />
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
