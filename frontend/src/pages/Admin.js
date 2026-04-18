import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminPage = () => {
const [users, setUsers] = useState([]);
const [posts, setPosts] = useState([]);
const [tab, setTab] = useState('users');

const { user: authUser } = useAuth();
const { user } = useAuth(); // ✅ get user
const navigate = useNavigate(); // ✅ for redirect

useEffect(() => {

  // ❌ STOP if not logged in
  if (!authUser) return;

  // ❌ STOP if not admin
  if (authUser.role !== "admin") return;

  // ✅ ONLY ADMIN CAN FETCH
  API.get('/admin/users')
    .then(r => setUsers(r.data))
    .catch(err => console.error(err));

  API.get('/admin/posts')
    .then(r => setPosts(r.data))
    .catch(err => console.error(err));

}, [authUser]);

const toggleStatus = async (id) => {
const { data } = await API.put(`/admin/users/${id}/status`);
setUsers(users.map(u => u._id === id ? data.user : u));
};

const removePost = async (id) => {
await API.put(`/admin/posts/${id}/remove`);
setPosts(posts.map(p => p._id === id ? { ...p, status: 'removed' } : p));
};

useEffect(() => {

  // ❌ STOP if not logged in
  if (!authUser) return;

  // ❌ STOP if not admin
  if (authUser.role !== "admin") return;

  // ✅ ONLY ADMIN CAN FETCH
  API.get('/admin/users')
    .then(r => setUsers(r.data))
    .catch(err => console.error(err));

  API.get('/admin/posts')
    .then(r => setPosts(r.data))
    .catch(err => console.error(err));

}, [authUser]);


// ❌ NOT LOGGED IN
if (!authUser) {
  return (
    <section className="admin-section">
      <div className="admin-card">
        <h2>⚠️ Not Logged In</h2>
        <p>Please log in to access this page.</p>
      </div>
    </section>
  );
}

// ❌ NOT ADMIN
if (authUser.role !== "admin") {
  return (
    <section className="admin-section">
      <div className="admin-card">
        <h2>🚫 Access Denied</h2>
        <p>You are not authorized to view this page.</p>
      </div>
    </section>
  );
}

// ✅ NOT LOGGED IN UI
if (!user) {
  return (
    <section className="admin-section">
      <div className="admin-card">
        <h2>⚠️ Not Logged In</h2>
        <p>You must log in to access the admin dashboard.</p>

        <button
          className="btn-success"
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    </section>
  );
}

return (
  <section className="admin-section">

    <h1 className="admin-title">Admin Dashboard ⚙️</h1>

    <div className="admin-tabs">
      <button
        onClick={() => setTab('users')}
        className={tab === 'users' ? 'active' : ''}
      >
        👥 Members ({users.length})
      </button>

      <button
        onClick={() => setTab('posts')}
        className={tab === 'posts' ? 'active' : ''}
      >
        📝 Posts ({posts.length})
      </button>
    </div>

    {tab === 'users' && (
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>

                <td>
                  <span className={`status-badge ${u.status}`}>
                    {u.status}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() => toggleStatus(u._id)}
                    className={
                      u.status === 'active'
                        ? 'btn-danger'
                        : 'btn-success'
                    }
                  >
                    {u.status === 'active'
                      ? 'Deactivate'
                      : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    {tab === 'posts' && (
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {posts.map(p => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.author?.name}</td>

                <td>
                  <span className={`status-badge ${p.status}`}>
                    {p.status}
                  </span>
                </td>

                <td>
                  {p.status === 'published' && (
                    <button
                      className="btn-danger"
                      onClick={() => removePost(p._id)}
                    >
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

  </section>
);
};

export default AdminPage;