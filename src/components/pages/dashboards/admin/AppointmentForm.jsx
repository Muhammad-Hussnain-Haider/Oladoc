import React, { useState } from "react";

export default function AppointmentForm({ onClose }) {
  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

  const [showSlots, setShowSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("");


  const slots = {
    morning: ["11:45 AM"],
    afternoon: [
      "12:00 PM",
      "12:15 PM",
      "12:30 PM",
      "12:45 PM",
      "01:00 PM",
      "01:15 PM",
      "01:45 PM",
      "02:00 PM",
      "02:15 PM",
      "02:30 PM",
      "02:45 PM",
      "03:00 PM",
      "03:15 PM",
      "03:30 PM",
      "03:45 PM",
      "04:00 PM",
      "04:15 PM",
      "04:30 PM",
      "04:45 PM",
    ],
    evening: [
      "05:00 PM",
      "05:15 PM",
      "05:30 PM",
      "05:45 PM",
      "06:00 PM",
      "06:15 PM",
      "06:30 PM",
      "06:45 PM",
    ],
  };

  const SlotButton = ({ slot }) => {
    const isSelected = slot === selectedSlot;

    return (
      <button
        type="button"
        onClick={() => {
          setSelectedSlot(slot);
          setShowSlots(false);
        }}
        className={`px-3 py-1 rounded-lg text-sm border transition
          ${
            isSelected
              ? "bg-[#ff9e15] text-white border-[#ff9e15]"
              : "border-slate-300 hover:border-[#ff9e15] hover:text-[#ff9e15]"
          }`}
      >
        {slot}
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-8">
      <div className="relative mx-auto w-full max-w-4xl min-h-[50vh] rounded-2xl bg-white p-6 shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-2 right-4 text-[14px] text-gray-500 hover:text-gray-700 font-bold"
        >
          ✕
        </button>

        <h1 className="mb-4 text-[16px] font-semibold text-slate-800">
          Appointment Form
        </h1>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 md:col-span-1">
            <input
              className={`${inputClass} pr-20`}
              placeholder="MR No"
              onBlur={() => {
                alert();
              }}
            /> 
          </div>

          <input className={inputClass} placeholder="Name" />
          <input className={inputClass} placeholder="Age" />
          <input className={inputClass} placeholder="Contact" />

          <select className={inputClass}>
            <option value="">Select Speciality</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Orthopedics</option>
          </select>

          <select className={inputClass}>
            <option value="">Select Doctor</option>
            <option>Dr. Smith</option>
            <option>Dr. Johnson</option>
          </select>

          <input type="date" className={inputClass} />
          <input
            readOnly
            value={selectedSlot}
            placeholder="Select Time Slot"
            onClick={() => setShowSlots(true)}
            className={`${inputClass} cursor-pointer `}
          />
        </div>

        <button className="mt-6 float-right rounded bg-[#000066] px-4 py-2 text-sm text-white">
          Submit Appointment
        </button>

        {showSlots && (
          <div className="absolute inset-0 z-40 bg-white rounded-2xl p-6">
            <p className="mb-2 text-sm font-semibold">☀ Morning</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {slots.morning.map((slot) => (
                <SlotButton key={slot} slot={slot} />
              ))}
            </div>

            <p className="mb-2 text-sm font-semibold">🌤 Afternoon</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {slots.afternoon.map((slot) => (
                <SlotButton key={slot} slot={slot} />
              ))}
            </div>

            <p className="mb-2 text-sm font-semibold">🌙 Evening</p>
            <div className="flex flex-wrap gap-2">
              {slots.evening.map((slot) => (
                <SlotButton key={slot} slot={slot} />
              ))}
            </div>
            <div>
              <button
                onClick={() => setShowSlots(false)}
                className="mt-6 absolute bottom-2 right-6  bg-[#000066] px-4 py-2 text-sm text-white rounded-lg font-semibold"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
