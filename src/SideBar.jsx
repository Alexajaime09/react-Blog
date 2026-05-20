import React from "react";
import { menu } from "./data/menu";

const SideBar = () => {
  return (
    <div className="bg-surface h-full rounded-lg flex flex-col p-5 gap-10">
      <h2 className="heading-lg">My Blog</h2>
      <ul className="flex flex-col gap-10 ">
        {menu.map((item) => {
          return (
            <div className="flex gap-5">
              <i className={`${item.icon} text-labelColor text-[24px]`}></i>
              <li key={item.id} className=" body-md cursor-pointer">
                {item.title}
              </li>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default SideBar;
