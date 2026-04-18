import { Link } from "react-router-dom";

function PostPreview({ posts }) {
  if (!posts || posts.length === 0) {
    return <p>No posts yet. Be the first to write one!</p>;
  }

  return (
    <section className="posts-section">
      <h2>Latest Posts</h2>

      <div className="posts-grid">
        {posts.map(post => (
          <div key={post._id} className="post-card">

            {post.image && (
              <img
                src={`http://localhost:5000/uploads/${post.image}`}
                alt={post.title}
              />
            )}

            <h3>
              <Link to={`/posts/${post._id}`}>
                {post.title}
              </Link>
            </h3>

            <p>{post.body.substring(0, 120)}...</p>

            <small>
              By {post.author?.name} ·{" "}
              {new Date(post.createdAt).toLocaleDateString()}
            </small>

          </div>
        ))}
      </div>
    </section>
  );
}

export default PostPreview;