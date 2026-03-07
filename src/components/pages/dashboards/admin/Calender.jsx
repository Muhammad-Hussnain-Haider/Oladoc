import React, { useState } from "react";
import { format } from "date-fns";

const Calender = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const calendarDays = [];

  for (let i = 0; i < firstDayOfMonth; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handleSelectDate = (day) => {
    setSelectedDate(new Date(currentYear, currentMonth, day));
    setIsOpen(false);
  };

  return (
    <div className="fixed right-0 top-16 p-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border rounded-md shadow-sm hover:bg-gray-50"
      >
        <span>
          <i class="fa-solid fa-calendar"></i>
        </span>
        <span>{format(selectedDate, "EEEE, do MMMM")}</span>
      </button>

      {isOpen && (
        <div className="absolute top-16 -left-6 bg-white shadow-lg rounded-lg p-4 z-50">
          <h3 className="text-center font-semibold mb-2">
            {format(selectedDate, "MMMM yyyy")}
          </h3>

          <div className="grid grid-cols-7 text-center font-medium mb-1">
            {WEEK_DAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, idx) => (
              <button
                key={idx}
                className={`p-2 text-center rounded hover:bg-blue-100 ${
                  day === selectedDate.getDate() ? "bg-blue-200 font-bold" : ""
                }`}
                onClick={() => day && handleSelectDate(day)}
              >
                {day || ""}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calender;
