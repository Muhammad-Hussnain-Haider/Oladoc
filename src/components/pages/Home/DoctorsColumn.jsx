import { Link } from "react-router-dom";
const DoctorsColumn = ({ title, items }) => {
  return (
    <div className="ml-14">
      <h3 className="font-semibold text-lg mb-4 ml-2">{title}</h3>

      <ul className="space-y-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-2 text-[12px] text-[#4D545C] cursor-pointer group"
          >
            <span className="flex items-center justify-center w-4 text-[#4D545C]">
              <i className="fa-solid fa-chevron-right text-[10px] leading-none text-[#000066]"></i>
            </span>
            <a href={item.to} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DoctorsColumn;
