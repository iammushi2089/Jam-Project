// frontend/src/pages/CreatePostPage.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
const CreatePostPage = () => {
const [title, setTitle] = useState('');
const [body, setBody] = useState('');
const [image, setImage] = useState(null);
const [error, setError] = useState('');
const { user } = useAuth();
const navigate = useNavigate();
const handleSubmit = async (e) => {
e.preventDefault(); setError('');
const fd = new FormData();
fd.append('title', title);
fd.append('body', body);
if (image) fd.append('image', image);
try {
const { data } = await API.post('/posts', fd);
navigate(`/posts/${data._id}`);
} catch (err) { setError(err.response?.data?.message || 'Failed to publish post'); }
};
return (
  <div className="content">
    <div className="form">

      <h1>Write a New Post</h1>
      <p>Share something with your community 👟</p>

      {error && <p className="form-status">{error}</p>}

      <form onSubmit={handleSubmit}>

        <label>Post Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter post title"
          required
        />

        <label>Post Content</label>
        <textarea
          value={body}
          onChange={e => setBody(e.target.value)}
          placeholder="Write your post here..."
          rows={8}
          required
        />

        {user?.role === 'admin' && (
          <div>
            <label>Upload Cover Image (Admin only)</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setImage(e.target.files[0])}
            />
          </div>
        )}

        <button type="submit">Publish Post</button>

      </form>

    </div>
  </div>
);
};
export default CreatePostPage;