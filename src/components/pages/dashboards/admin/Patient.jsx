import React, { useState } from "react";
import PatientForm from "./PatientForm";
import PatientList from "./PatientList";

const Patient = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="absolute top-18 right-8">
        <button
          onClick={() => setOpen(true)}
          className="bg-[#ff9e15] text-white font-semibold p-2 rounded-md"
        >
          Patient Form
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          
          <div className="max-h-[110vh]  p-4">
            <PatientForm onClose={() => setOpen(false)} />
          </div>

        </div>
      )}
      <PatientList/>
      
    </>
  );
};

export default Patient;
