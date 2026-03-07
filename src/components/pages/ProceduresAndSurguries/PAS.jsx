import React from "react";
import PAS_Content from "./PAS_Content";
import SS from "./SS";
import SurgeryBookingForm from "./SurgeryBookingForm";
import FindMoreTests from "./FindMoreTests";

const PAS = () => {
  return (
    <div>
      <PAS_Content />
      <div className="flex items-start">
        <SS />
        <SurgeryBookingForm />
      </div>
      <FindMoreTests/>
    </div>
  );
};

export default PAS;
