import React from "react";

const LabTests = () => {
  const labTests = [
    { label: "MRI in Lahore", link: "/lab/mri-lahore" },
    { label: "X-RAY in Lahore", link: "/lab/xray-lahore" },
    { label: "CT Scan in Lahore", link: "/lab/ctscan-lahore" },
    { label: "Mammography in Lahore", link: "/lab/mammo-lahore" },
    { label: "Ultrasound in Lahore", link: "/lab/ultrasound-lahore" },
  ];

  return (
    <div className=" text-white py-4 px-6 ml-22 w-53">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-sm  font-semibold mb-2">Lab Test</h3>

        <ul className="space-y-2">
          {labTests.map((test, index) => (
            <li key={index}>
              <a
                href={test.link}
                className="text-[#BDB7B7] hover:text-white text-sm"
              >
                {test.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LabTests;
