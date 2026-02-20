import React, { useEffect, useState } from "react";
import PostHeader from "./PostHeader";
import PostBody from "./PostBody";
import PostFooter from "./PostFooter";
import PostComment from "./PostComment";
import { Link } from "react-router-dom";
import { Button, Input } from "@heroui/react";
import { createCommentAPI } from "../../services/CommentService";

export default function PostCard({ post, commentsLimit }) {
  const [commentContent, setCommentContent] = useState("");
  const [comments, setComments] = useState(post.comments || []);
  const [loading, setLoading] = useState(false)

  function reverseComments() {
    // deep copy
    const newComments = structuredClone(comments);
    // update comments
    newComments.reverse();
    // setState
    setComments(newComments);
  }

 async function createComment(e){
  e.preventDefault();
    setLoading(true)                    
   const response = await createCommentAPI(commentContent , post.id);

   if(response.message == 'success'){
    setComments(response.comments)
    setCommentContent("")
   }
   setLoading(false)
}

  useEffect(() => {
    reverseComments();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="w-xl mx-auto pt-3">
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
          <PostHeader
            photo={post.user.photo}
            name={post.user.name}
            date={post.createdAt}
          />
          <Link to={"/single-post/" + post.id}>
            <PostBody body={post.body} image={post.image} />
          </Link>
          {/* post footer */}

          <PostFooter commentsLength={comments.length} postId={post.id} />

          <form onSubmit={createComment}>
            <div className="flex gap-2 mt-3">
              <Input
                value={commentContent}
                onChange={(e)=> setCommentContent(e.target.value)}
                placeholder="Add Comment ......."
              />
              <Button disabled={commentContent.length === 0} isLoading={loading} type="submit">Comment</Button>
            </div>
          </form>

          {/* comments */}

          {comments.length > 0 &&
            //   <PostComment comment={post.comments[0]} />
            comments
              .slice(0, commentsLimit)
              .map((comment) => (
                <PostComment key={comment._id} comment={comment} />
              ))}
        </div>
      </div>
    </div>
  );
}
