import React from "react";

/* 
border
bg
focus state
padding
text-color
placeholder style

*/

const Input = () => {
  return (
    <div className=" inline p-2 relative">
      <i class="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-secondaryText "></i>
      <input
        className=" font-text bg-white/5  rounded-md pl-10 pr-7 w-[260px] h-11 border caption text-textPrimary placeholder:text-textSecondary outline-none transition-all duration-200 focus:border-primary focus:ring-1 focus:ring-primary/20 hover:border-primary shadow-sm "
        type="text"
        placeholder="search"
      />
    </div>
  );
};

export default Input;
