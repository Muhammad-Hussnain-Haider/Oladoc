import React from "react";
import CI1 from "../../../assets/UmerFayaz.png"
import CI2 from "../../../assets/AneebRyan.png"
import CI3 from "../../../assets/ZanaibTariq.png"


export default function Feedback() {
  return (
    <div className="w-full flex flex-col items-center py-12 px-4 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Our Customers <span className="text-[#000066]">love us</span>
      </h2>
      <p className="text-gray-700 mb-6 max-w-xl">
        Check out the reviews from our satisfied customers
      </p>
      <section className="w-full bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 ">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-[0_4px_10px_0_rgba(0,0,0,0.25)] p-6 text-center">
              <div className="mb-4">
                <span className="inline-flex bg-orange-100 text-orange-500 px-2 py-1 rounded-md">
                  ★★★★★
                </span>
              </div>
              <p className="text-gray-600 text-[16px] mb-6">
                “Great platform, very efficient and works really well on both
                phone and web. I think this is the most easiest way of booking
                appointments in Pakistan as it has made the whole process much
                more efficient.”
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={CI1}
                  alt="Umer Fayyaz"
                  className="w-16 h-16 rounded-full border-2 border-orange-500 mb-2"
                />
                <span className="text-blue-900 font-semibold">Umer Fayyaz</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-[0_4px_10px_0_rgba(0,0,0,0.25)] p-6 text-center">
              <div className="mb-4">
                <span className="inline-flex bg-orange-100 text-orange-500 px-3 py-1 rounded-full">
                  ★★★★★
                </span>
              </div>
              <p className="text-gray-600 text-[16px] mb-6">
                “A very helpful app for booking appointments and searching for
                the required doctors. Has made my life a lot easy. I would
                strongly recommend this to all”
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={CI2}
                  alt="Aneeb Ryan"
                  className="w-16 h-16 rounded-full border-2 border-orange-500 mb-2"
                />
                <span className="text-blue-900 font-semibold">Aneeb Ryan</span>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-[0_4px_10px_0_rgba(0,0,0,0.25)] p-6 text-center">
              <div className="mb-4">
                <span className="inline-flex bg-orange-100 text-orange-500 px-3 py-1 rounded-full">
                  ★★★★★
                </span>
              </div>
              <p className="text-gray-600 text-[16px] mb-6">
                “Literally the best website to book the appointments online for
                Doctors. The service is great, helpline guys are very
                cooperative and understanding. And I don't have to hassle
                through different hospitals anymore now.”
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={CI3}
                  alt="Zainab Tariq"
                  className="w-16 h-16 rounded-full border-2 border-orange-500 mb-2"
                />
                <span className="text-blue-900 font-semibold">
                  Zainab Tariq
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
