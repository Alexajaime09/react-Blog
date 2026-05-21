import React from "react";
import img1 from "../assets/img1.jpeg";
import IconCard from "./IconCard";

const PostCard = ({ topic, title, content, author, createdAt }) => {
  return (
    <div className="mt-10 flex flex-col w-[300px] h-[465px] md:flex-row bg-surface md:w-full md:h-[200px]  p-4 rounded-[16px] gap-5 md:items-center">
      <div className="md:w-1/4 w-[268px] h-[268px] md:h-full ">
        <img
          className="rounded-[10px] h-full w-full object-fit:cover "
          src={img1}
          alt=""
        />
      </div>

      <div className="flex flex-col md:w-3/4    items-start  md:justify-around md:gap-4  gap-4">
        <div className="flex w-full gap-4 items-center">
          <p className="bg-topicColor inline-flex text-tiny md:text-[12px] font-light rounded-md text-primaryText self-start font-text py-1 px-2 md:px-3 ">
            {topic}
          </p>
          <p className="caption">{createdAt}</p>
        </div>

        <p className="heading-lg">{title}</p>
        <p className="body-md  line-clamp-2">{content}</p>
        <div className="flex w-full gap-2 items-center  justify-between items-center">
          <div>
            <p className="font-text md:text-[14px] text-tiny text-labelColor font-normal">
              {author}
            </p>
          </div>
          <div className="flex justify-around items-center gap-5 md:gap-6">
            <IconCard color={"heart"} icon={"heart"} likes={20} />
            <IconCard color={"posted"} icon={"posted"} />
            <IconCard color={"delete"} icon={"delete"} />
            <IconCard color={"edit"} icon={"edit"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
