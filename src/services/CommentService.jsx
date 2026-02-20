import axios from "axios";
import React from "react";

export async function createCommentAPI(content, post) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/comments",
      {
        content,
        post,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    console.log(data);
    return data;
  } catch (error) {
    console.log("Error in createCommentAPI", error);
  }
}
