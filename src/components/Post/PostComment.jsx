import React from "react";
import placeHolderImage from "../../assets/default-avatar-photo-placeholder-profile-icon-vector.jpg";

export default function PostComment({ comment }) {
  return (
    <div>
      <div className="flex items-center space-x-2 p-4 text-md ">
        <div className="flex self-start cursor-pointer">
          <img
            onError={(e) => (e.target.src = placeHolderImage)}
            src={comment.commentCreator.photo}
            alt={comment.commentCreator.name}
            className="h-8 w-8 object-fill rounded-full"
          />
        </div>
        <div className="flex items-center justify-center space-x-2">
          <div className="block ">
            <div className="bg-gray-100 w-auto rounded-xl px-2 pb-2">
              <div className="font-medium">
                <h2 className="text-gray-800">{comment.commentCreator.name}</h2>
              </div>
              <div className="">{comment.content}</div>
            </div>
            <div className="flex justify-start items-center text-xs w-full">
              <div className="font-semibold text-gray-700 px-2 flex items-center justify-center space-x-1">
                <a href="#" className="hover:underline">
                  <small>update</small>
                </a>
                <small className="self-center">.</small>
                <a href="#" className="hover:underline">
                  <small>delete</small>
                </a>
                <small className="self-center">.</small>
                <span>
                  {comment.createdAt.split(".", 1)[0].replace("T", " ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
