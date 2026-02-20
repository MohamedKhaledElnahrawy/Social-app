import { Button, Textarea } from "@heroui/react";
import React, { useState } from "react";
import { createPostAPI } from "../../services/PostServices";

export default function PostForm({ getAllPosts }) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [loading, setLoading] = useState(false);

  function handleImage(e) {
    setImage(e?.target.files[0]);
    setImageName(e?.target.files[0].name);
    setImageUrl( e && URL.createObjectURL(e.target.files[0]));

    if (e) {
      e.target.value = "";
    }
  }

  async function createPost(e) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    body && formData.append("body", body);
    image && formData.append("image", image);

    const response = await createPostAPI(formData);

    if (response.message == "success") {
        await getAllPosts();
      setBody(" ");
      setImage(null);
      setImageName("");
      setImageUrl("");
    }
    setLoading(false);
  }
  return (
    <div className="p-6 mt-4 mb-4 rounded-md shadow bg-white">
      <form onSubmit={createPost}>
        <Textarea
          onChange={(e) => setBody(e.target.value)}
          placeholder="What's on your mind?"
          rows={4}
        ></Textarea>
        {imageUrl && (
          <div className="relative mt-3 cursor-pointer">
            <svg
              on
              onClick={() => handleImage(null)}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6 absolute top-4 right-4 cursor-pointer text-white bg-black rounded-full p-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>

            <img
              className="w-full mt-3 h-80 object-fill rounded-md"
              src={imageUrl}
              alt={imageName}
            />
          </div>
        )}
        <div className="flex justify-between items-center mt-2">
          <label className="flex gap-1 cursor-pointer hover:text-blue-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>

            <span>{imageName}</span>
            <input
              onChange={handleImage}
              type="file"
              className="border border-gray-300 rounded-md p-2 mb-4 hidden"
            ></input>
          </label>
          <Button disabled={!(body || image)} isLoading={loading} type="submit">
            Post
          </Button>
        </div>
      </form>
    </div>
  );
}
