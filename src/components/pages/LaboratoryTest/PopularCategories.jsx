import React, { useState } from "react";
import LiverTests from "../../../assets/LiverTests.png";

const tests = [
  {
    id: 1,
    title: "Ultra sound (USG): Abdomen",
    subtitle: "Abdominal Scan",
    price: "Rs. 2,800 - 3,000",
    badge: "Free Home Sample",
  },
  {
    id: 2,
    title: "USG Anomaly Scan",
    subtitle: "Pregnancy Scan",
    price: "Rs. 3,500 - 4,000",
    badge: "Free Home Sample",
  },
  {
    id: 3,
    title: "Ultra sound (USG): Scan Fetal Growth Scan",
    subtitle: "Fetal Growth Check",
    price: "Rs. 3000",
    badge: "Free Home Sample",
  },
];

const PopularCategories = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="ml-24 mb-12">
      <div
        className="flex w-295 items-center justify-between pb-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-4">
          <img
            src={LiverTests}
            alt="Liver Tests"
            className="w-12 h-12 rounded-full border border-gray-600 object-cover"
          />

          <div>
            <h3 className="text-base font-semibold">Liver Tests</h3>
            <p className="text-sm text-gray-500">
              Tests related to Liver Health
            </p>
          </div>
        </div>

        <button className="flex items-center justify-center w-8 h-8 text-[35px]">
          {open ? "-" : "+"}
        </button>
      </div>

      {!open && (
        <div className="w-297.5 bg-gray-100 rounded-lg py-3 text-center cursor-pointer mt-12">
          <span className="text-[#000066] font-semibold flex justify-center items-center gap-2">
            🔍 Find More Tests
          </span>
        </div>
      )}

      {open && (
        <>
          <div className="mt-6 flex gap-4 overflow-x-auto pb-4">
            {tests.map((test) => (
              <div
                key={test.id}
                className="min-w-96 bg-gray-100 rounded-2xl p-5 shadow-[0_2px_4px_0_rgba(0,0,0,0.46)] shrink-0"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {test.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">{test.subtitle}</p>

                <div className="flex justify-end -mt-4 -mr-5">
                  <span className="text-green-600 text-[11px] font-medium bg-white px-2 py-1">
                    🏠 {test.badge}
                  </span>
                </div>

                <p className="text-gray-900 font-semibold mt-4">{test.price}</p>

                <button className="mt-4 w-full bg-[#000066] text-white py-2 rounded-md text-[12px]">
                  Add to cart
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 w-297.5 bg-[#E5E5F0] rounded-lg py-3 text-center cursor-pointer">
            <span className="text-[#000066] font-semibold flex justify-center items-center gap-2">
              🔍 Find More Tests
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default PopularCategories;
