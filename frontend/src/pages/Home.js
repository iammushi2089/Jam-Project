import { useState, useEffect } from "react";
import API from "../api/axios";

import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import PreviewCards from "../components/PreviewCards";
import PostPreview from "../components/PostPreview"; // NEW

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error("Error fetching posts:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <Hero />

      <Highlights />

      {/* Your original design */}
      <PreviewCards />

      {/* Module requirement (dynamic posts) */}
      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <PostPreview posts={posts} />
      )}
    </main>
  );
}

export default Home;