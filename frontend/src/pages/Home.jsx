import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [commentText, setCommentText] = useState({});

  // FETCH POSTS
  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // CREATE POST
  const handlePost = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("content", content);
      if (image) formData.append("image", image);

      await API.post("/posts", formData);

      setContent("");
      setImage(null);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // LIKE POST
  const handleLike = async (id) => {
    try {
      await API.put(`/posts/like/${id}`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // COMMENT
  const handleComment = async (id) => {
    try {
      await API.post(`/posts/comment/${id}`, {
        text: commentText[id],
      });

      setCommentText({ ...commentText, [id]: "" });
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE POST
  const handleDelete = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 DELETE COMMENT (NEW)
  const handleDeleteComment = async (postId, commentId) => {
    try {
      await API.delete(`/posts/comment/${postId}/${commentId}`);
      fetchPosts(); // refresh
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container">

      {/* CREATE POST */}
      <div className="card">
        <form onSubmit={handlePost}>
          <input
            type="text"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <button type="submit">Post</button>
        </form>
      </div>

      {/* POSTS */}
      {posts.map((post) => (
        <div className="card" key={post._id}>

          {/* HEADER */}
          <div className="post-header">
            <img
              src={
                post.user?.profilePic
                  ? `http://localhost:5000/uploads/${post.user.profilePic}`
                  : "https://via.placeholder.com/40"
              }
              className="profile-pic"
              alt="user"
            />
            <strong>{post.user?.username}</strong>
          </div>

          <p>{post.content}</p>

          {/* IMAGE */}
          {post.image && (
            <img
              src={`http://localhost:5000/uploads/${post.image}`}
              className="post-img"
              alt="post"
            />
          )}

          {/* LIKE */}
          <button onClick={() => handleLike(post._id)}>
            ❤️ {post.likes.length} Likes
          </button>

          {/* DELETE POST */}
          <button onClick={() => handleDelete(post._id)}>
            🗑 Delete
          </button>

          {/* COMMENT INPUT */}
          <input
            type="text"
            placeholder="Add comment..."
            value={commentText[post._id] || ""}
            onChange={(e) =>
              setCommentText({
                ...commentText,
                [post._id]: e.target.value,
              })
            }
          />

          <button onClick={() => handleComment(post._id)}>
            Comment
          </button>

          {/* 🔥 COMMENTS LIST WITH DELETE */}
          {post.comments.map((c) => (
            <div
              key={c._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <p>💬 {c.text}</p>

              {/* DELETE COMMENT BUTTON */}
              <button
                onClick={() =>
                  handleDeleteComment(post._id, c._id)
                }
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Home;