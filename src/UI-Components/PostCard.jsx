import React from "react";

const PostCard = ({ topic, title, content, author, createdAt }) => {
  return (
    <div className="mt-10 flex flex-col w-full bg-surface h-[300px] p-5 rounded-[16px] ">
      <p className="bg-topicColor inline-flex text-[12px] font-light rounded-md text-primaryText self-start font-text py-1 px-3 ">
        {topic}
      </p>
      <p className="heading-lg">{title}</p>
      <p className="body-md">{content}</p>
      <p className="font-text text-authorColor font-normal">{author}</p>
    </div>
  );
};

export default PostCard;
