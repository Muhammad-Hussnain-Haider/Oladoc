import React from "react";

const Button = ({ children, variant }) => {
  const base = "px-3 py-1 rounded font-medium text-sm";
  const style =
    variant === "secondary"
      ? "bg-gray-100 text-gray-700"
      : "bg-[#000066] text-white";
  return <button className={`${base} ${style}`}>{children}</button>;
};

export default Button;
