import React from "react";
import Button from "./UI-Components/Button";
import Input from "./UI-Components/Input";
import PostCard from "./UI-Components/PostCard";

const Content = () => {
  return (
    <div className=" h-full  rounded-lg p-5">
      <h1 className=" heading-xl ">Content</h1>
      <p className="body-md">text</p>
      <p className="caption">caption</p>
      <Button children={"publish"} variant="publish" />
      <Button children={"publish"} variant="update" />
      <Input />
      <PostCard
        topic={"topic"}
        title={"The future of the Intelligence Artifitial"}
        content={
          "The AI is transforming the world at an accelerated pace.The AI is transforming the world at an accelerated pace"
        }
        author={"Mike"}
        createdAt={"2 min ago"}
      />
    </div>
  );
};

export default Content;
