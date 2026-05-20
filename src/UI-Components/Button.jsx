import React from "react";

const Button = ({ children, variant = "primary" }) => {
  const variants = {
    publish: "bg-primaryColor font-text text-primaryText",
    update: "bg-secondaryColor font-text text-primaryText",
  };
  return (
    <button
      className={`rounded-md py-1 px-6 transition-all cursor-pointer hover:opacity-90 active:scale-110 ${variants[variant]} `}
    >
      {children}
    </button>
  );
};

export default Button;
