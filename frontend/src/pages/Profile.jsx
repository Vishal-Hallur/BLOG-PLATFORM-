import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [username, setUsername] = useState("");
  const [image, setImage] = useState(null);

  // FETCH USER
  const fetchUser = async () => {
    const res = await API.get("/users/me");
    setUser(res.data);
    setUsername(res.data.username);
  };

  // FETCH POSTS
  const fetchPosts = async () => {
    const res = await API.get("/posts");

    const myPosts = res.data.filter(
      (post) => post.user._id === user?._id
    );

    setPosts(myPosts);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  // UPDATE PROFILE
  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("username", username);
    if (image) formData.append("image", image);

    await API.put("/users/update", formData);

    setEditMode(false);
    fetchUser();
  };

  if (!user) return null;

  return (
    <div className="container">

      {/* 🔥 PROFILE HEADER */}
      <div className="card profile-header">

        {/* PROFILE IMAGE */}
        <img
          src={
            user.profilePic
              ? `http://localhost:5000/uploads/${user.profilePic}`
              : "https://via.placeholder.com/100"
          }
          className="profile-pic-large"
          alt="profile"
        />

        {/* RIGHT SIDE */}
        <div className="profile-info">

          {/* USERNAME */}
          <h2 className="username">{user.username}</h2>

          {/* 🔥 STATS ROW */}
          <div className="profile-stats">
            <div>
              <strong>{posts.length}</strong>
              <p>Posts</p>
            </div>

            <div>
              <strong>0</strong>
              <p>Followers</p>
            </div>

            <div>
              <strong>0</strong>
              <p>Following</p>
            </div>
          </div>

          {/* EDIT BUTTON */}
          {!editMode ? (
            <button onClick={() => setEditMode(true)}>
              ✏️ Edit Profile
            </button>
          ) : (
            <>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
              />

              <button onClick={handleUpdate}>Save</button>
            </>
          )}
        </div>
      </div>

      {/* 🔥 POSTS GRID */}
      <div className="grid">
        {posts.map((post) => (
          <div key={post._id}>
            {post.image && (
              <img
                src={`http://localhost:5000/uploads/${post.image}`}
                className="grid-img"
                alt="post"
              />
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default Profile;