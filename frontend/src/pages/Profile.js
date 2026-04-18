import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  const { user: authUser, logout } = useAuth(); // ✅ get auth user
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {

    if (!authUser) return; // ✅ STOP if not logged in

    API.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(err => console.error(err));

    API.get("/posts/my-posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));

  }, [authUser]);

  // ✅ NOT LOGGED IN UI
  if (!authUser) {
    return (
      <section className="profile-section">
        <div className="profile-card">
          <h2>⚠️ Not Logged In</h2>
          <p>You need to log in to view your profile.</p>

          <button
            className="logout-btn"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>
      </section>
    );
  }

  // ✅ LOADING STATE
  if (!user) {
    return (
      <section className="profile-section">
        <p>Loading profile...</p>
      </section>
    );
  }

  return (
    <section className="profile-section">

      {/* HEADER */}
      <div className="profile-header">

        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2>{user.name}</h2>
          <p className="profile-email">{user.email}</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

      {/* USER INFO CARD */}
      <div className="profile-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      {/* POSTS */}
      <h3 className="profile-subtitle">My Posts</h3>

      {posts.length === 0 ? (
        <p className="no-posts">You haven't created any posts yet.</p>
      ) : (
        <div className="post-container">
          {posts.map(post => (
            <div key={post._id} className="post-card">
              <h4>{post.title}</h4>
              <p>{post.body.substring(0, 100)}...</p>

              <div className="post-footer">
                <span className={`status-badge ${post.status}`}>
                  {post.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}

export default Profile;