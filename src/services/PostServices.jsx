import axios from "axios";
import React from "react";

export async function getPosts() {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params:{
          limit:20,
          sort:'-createdAt',

        }
      }
    );
    // console.log(data);
    return data;
  } catch (error) {
    console.log("Error fetching posts:", error);
    return error;
  }
}
export async function createPostAPI(formData) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    // console.log(data);
    return data;
  } catch (error) {
    console.log("Error fetching posts:", error);
  }
}

export async function getPostApi(postId) {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts/" + postId,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    // console.log(data);
    return data;
  } catch (error) {
    console.log("Error fetching posts:", error);
    return error;
  }
}
