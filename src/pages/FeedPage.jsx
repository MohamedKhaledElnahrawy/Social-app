import React, { useEffect, useState } from "react";
import { getPosts } from "../services/PostServices";
import LoadingScreen from "../components/LoadingScreen";
import PostCard from "../components/Post/PostCard";
import PostForm from "../components/Post/PostForm";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getAllPosts() {
    let response = await getPosts();
    if (response.message == "success") {
      setPosts(response.posts);
    }
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getAllPosts();
  }, []);

  return (
    <div className="w-xl mx-auto">
      <PostForm getAllPosts = {getAllPosts}/>
      {loading ? (
        <LoadingScreen />
      ) : (
        posts.map((post) => (
          <PostCard post={post} key={post.id} commentsLimit={1} />
        ))
      )}
    </div>
  );
}
