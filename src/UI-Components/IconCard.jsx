import React from "react";

const IconCard = ({ icon, color, likes }) => {
  const iconColors = {
    posted: "text-greenStateText",
    delete: "text-redState",
    edit: "text-secondaryText",
    heart: "text-labelColor",
  };
  const icons = {
    posted: <i class="fa-solid fa-check"></i>,
    delete: <i class="fa-solid fa-trash-can"></i>,
    edit: <i class="fa-solid fa-pencil"></i>,
    heart: <i class="fa-solid fa-heart"></i>,
  };
  return (
    <div
      className={`text-[12px] flex gap-1 md:gap-2 cursor-pointer md:text-sm  ${iconColors[color] || ""}`}
    >
      <p>{icons[icon]}</p>
      <p>{likes}</p>
    </div>
  );
};

export default IconCard;
