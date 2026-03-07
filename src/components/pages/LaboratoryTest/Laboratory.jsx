import React from 'react'
import LaboratoryContent from './LaboratoryContent'
import Popular_labs from './Popular_labs';
import LabCard from './LabCard';
import PopularMedicalTests from './PopularMedicalTests';
import PopularRadiologyTests from './PopularRadiologyTests';
import PopularCategories from './PopularCategories';
import HelpBanner from './HelpBanner';
import DownloadApp from './DownloadApp';
const Laboratory = () => {
  return (
    <div>
      <LaboratoryContent/>
      <Popular_labs/>
      <LabCard/>
      <PopularMedicalTests/>
      <PopularRadiologyTests/>
      <PopularCategories/>
      <HelpBanner/>
      <DownloadApp/>
    </div>
  )
}

export default Laboratory;
