import axios from "axios";
import React from "react";

export async function sendRegisterData(values) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/users/signup",
      values
    );
    return data;
  } catch (err) {
    return err.response.data;
  }
}
