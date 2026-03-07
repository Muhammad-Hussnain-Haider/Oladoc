import React from "react";
import calender from "../../../../assets/calendar1.png";
import call from "../../../../assets/call.png";
import surgery from "../../../../assets/surgery.png";
import patient from "../../../../assets/patient1.png";

const statsData = [
  { title: "Appointments", value: "1,250", change: "4.8%", trend: "up", icon: calender },
  { title: "Call consultancy", value: "1,002", change: "40%", trend: "up", icon: call },
  { title: "Surgeries", value: "60", change: "25%", trend: "down", icon: surgery },
  { title: "Total patient", value: "1,835", change: "2.1%", trend: "up", icon: patient },
];

const SmallContainer = () => {
  return (
    <div className="w-full max-w-285 fixed top-32 left-54  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 ">
      {statsData.map((stat, index) => (
        <div
          key={index}
          className="flex flex-col bg-white p-4 rounded-2xl shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-200 rounded-full p-2">
              <img src={stat.icon} alt={stat.title} className="w-8 h-8" />
            </div>
            <div className="text-gray-500 text-[16px] font-semibold">{stat.title}</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xl font-bold">{stat.value}</div>
            <div
              className={`text-sm ${
                stat.trend === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {stat.trend === "up" ? "▲" : "▼"} {stat.change} from last week
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SmallContainer;
