const CityDoctorHeader = ({ data }) => {
  const filters = [
    "Female Doctors",
    "Doctors Near Me",
    "Most Experienced",
    "Lowest Fee",
    "Highest Rated",
    "Available Today",
    "Discounts",
    "Video Consultation",
  ];
  return (
    <div className=" mx-auto ml-24 mb-6">
      <nav className="text-sm text-gray-500 mb-2 ">
        <span className="cursor-pointer text-[12px]">Home</span>
        <span className="mx-2">›</span>
        <span className="cursor-pointer  text-[12px]">Pakistan</span>
        <span className="mx-2">›</span>
        <span className="cursor-pointer  text-[12px]">{data.city}</span>
        <span className="mx-2">›</span>
        <span className="text-gray-700 font-medium text-[12px] cursor-pointer">
          {data.data}
        </span>
      </nav>

      <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
        {data.count} {data.specialty}
      </h1>

      <p className="mt-1 text-sm md:text-base text-gray-600 max-w-4xl">
        {data.description}
      </p>
      <div className="mt-8 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {" "}
        {filters.map((filter) => (
          <button
            key={filter}
            className="whitespace-nowrap rounded-full border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            {" "}
            {filter}{" "}
          </button>
        ))}{" "}
      </div>
    </div>
  );
};

export default CityDoctorHeader;
