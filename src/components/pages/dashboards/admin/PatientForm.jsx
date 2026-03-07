import React from "react";

export default function PatientForm({ onClose }) {
  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
  const textareaClass =
    "w-full rounded-lg border border-slate-300 px-3 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

  return (
    <div className="mx-auto max-w-650 rounded-2xl bg-white p-8 shadow relative">
      <button
        onClick={onClose}
        className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-[14px] font-bold cursor-pointer"
      >
        ✕
      </button>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[16px] font-semibold text-slate-800">
          Patient Demographics
        </h1>
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <input
            type="time"
            className="rounded-md border border-slate-300 px-2 py-1"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-5">
        <select className={inputClass}>
          <option>Mr</option>
          <option>Mrs</option>
          <option>Miss</option>
          <option>Dr</option>
        </select>
        <input className={inputClass} placeholder="Name" />
        <select className={inputClass}>
          <option>Gender</option>
        </select>
        <input type="date" className={inputClass} />
        <input className={inputClass} placeholder="Age" />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-5">
        <select className={inputClass}>
          <option>Marital Status</option>
        </select>
      </div>

      <h2 className="mt-6 mb-2 text-[16px] font-semibold text-slate-800">
        Address
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <textarea className={textareaClass} placeholder="Address " />
        <select className={inputClass}>
          <option>Nationality</option>
        </select>
        <select className={inputClass}>
          <option>Country</option>
        </select>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
        <select className={inputClass}>
          <option>Province</option>
        </select>
        <select className={inputClass}>
          <option>District</option>
        </select>
        <input className={inputClass} placeholder="Email" />
        <input className={inputClass} placeholder="Mobile" />
      </div>

      <h2 className="mt-6 mb-2 text-[16px] font-semibold text-slate-800">
        Encounter Details
      </h2>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
        <input className={inputClass} placeholder="Employee ID" />
        <input className={inputClass} placeholder="Designation" />
        <input className={inputClass} placeholder="Unit" />
        <input className={inputClass} placeholder="Room No" />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-4">
        <select className={inputClass}>
          <option>Room Type</option>
        </select>
        <input className={inputClass} placeholder="Doctor / Speciality" />
        <input className={inputClass} placeholder="Amount to Pay" />
        <textarea className={textareaClass} placeholder="Special Notes" />
      </div>

      <div className="mt-6 flex justify-end gap-4">
        <button
          onClick={onClose}
          className="rounded-md bg-red-100 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-200"
        >
          Clear All
        </button>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          Submit
        </button>
      </div>
    </div>
  );
}
