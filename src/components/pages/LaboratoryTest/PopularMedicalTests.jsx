import { useRef, useState, useEffect } from "react";

const tests = [
  {
    id: 1,
    title: "Complete Blood Count (CBC)",
    subtitle: "Known as Blood CP Test",
    price: "Rs. 750 - 1,050",
    badge: "Free Home Sample",
  },
  {
    id: 2,
    title: "Renal Function Test (RFT)",
    subtitle: "Kidney Health Check",
    price: "Rs. 1,800 - 2,100",
    badge: "Free Home Sample",
  },
  {
    id: 3,
    title: "ESR",
    subtitle: "Erythrocyte Sedimentation Rate",
    price: "Rs. 350 - 700",
    badge: "Free Home Sample",
  },
  {
    id: 4,
    title: "Liver Function Test (LFT)",
    subtitle: "Liver Health",
    price: "Rs. 1,200 - 1,600",
    badge: "Free Home Sample",
  },
  {
    id: 5,
    title: "HbA1C",
    subtitle: "Known as Hemoglobin A1C",
    price: "Rs. 1,800 - 2,400",
    badge: "Free Home Sample",
  },
  {
    id: 6,
    title: "Uric Acid (Fluid)",
    subtitle: "Liver Health",
    price: "Rs. 700 - 900",
    badge: "Free Home Sample",
  },
];

export default function PopularMedicalTests() {
  const sliderRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);

  const scroll = (direction) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;
    setShowLeft(sliderRef.current.scrollLeft > 0);
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <div className="relative w-full max-w-300 -mt-6 mx-auto">
      <h2 className="mb-6 font-semibold text-[22px] px-6">
        Popular Medical Tests
      </h2>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className={`absolute -left-4 top-23 -translate-y-1/2
            bg-white border w-12 h-12 rounded-full
            flex items-center justify-center shadow
            transition-opacity duration-200
            ${
              showLeft
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }
          `}
        >
          <i className="fa-solid fa-chevron-left text-lg"></i>
        </button>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 px-6 overflow-x-hidden overflow-y-visible scroll-smooth pb-6 mb-10"
        >
          {tests.map((test) => (
            <div
              key={test.id}
              className="min-w-96 bg-gray-100 rounded-2xl p-5 shadow-[0_2px_4px_0_rgba(0,0,0,0.46)] shrink-0"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {test.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {test.subtitle}
              </p>

              <div className="flex justify-end -mt-4 -mr-5">
                <span className="text-green-600 text-[11px] font-medium bg-white px-2 py-1">
                  🏠 {test.badge}
                </span>
              </div>

              <p className="text-gray-900 font-semibold mt-4">
                {test.price}
              </p>

              <button className="mt-4 w-full bg-[#000066] text-white py-2 rounded-md text-[12px]">
                Add to cart
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute -right-5 top-23 -translate-y-1/2
            bg-white border w-12 h-12 rounded-full
            flex items-center justify-center shadow"
        >
          <i className="fa-solid fa-chevron-right text-lg"></i>
        </button>
      </div>
    </div>
  );
}
