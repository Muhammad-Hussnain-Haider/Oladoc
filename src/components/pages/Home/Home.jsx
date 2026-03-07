import React from "react";
import HomeContent from "./HomeContent";
import ServiceCards from "./ServiceCards";
import DoctorCategories from "./DoctorCategories";
import SearchByCondition from "./SearchByCondition";
import PartnerSection from "./PartnerSection";
import Partner from "./Partner";
import Feedback from "./Feedbacks";
import DownloadApp from "../LaboratoryTest/DownloadApp";
import DoctorsSection from "./DoctorsSection";
const Home = () => {
  return (
    <div>
      <HomeContent />
      <ServiceCards />
      <DoctorCategories/>
      <SearchByCondition/>
      <PartnerSection/>
      <Partner/>
      <Feedback/>
      <DownloadApp/>
      <DoctorsSection/>
    </div>
  );
};

export default Home;
