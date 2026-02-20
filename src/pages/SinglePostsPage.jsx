import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostCard from "../components/Post/PostCard";
import { getPostApi } from "../services/PostServices";
import LoadingScreen from "../components/LoadingScreen";

export default function SinglePostsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getPost() {
    const response = await getPostApi(id);
    if (response.message === "success") {
      // console.log(response.post);
      setPost(response.post);
    }
    setLoading(false);
  }
  useEffect(() => {
    getPost();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div>
    {loading ? <LoadingScreen /> : <PostCard post={post} commentsLimit={post.comments.length + 1} />}
    </div>;
}
