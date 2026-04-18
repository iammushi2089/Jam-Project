import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios"; // ✅ USE YOUR API INSTANCE
import gg from "../images/gg.webp";

function Register() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate(); // ✅ ADD

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    try {
      const res = await API.post("/auth/register", formData);

      console.log(res.data);

      // ✅ OPTIONAL: if backend returns token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      setSuccess(true);

      // ✅ CLEAR FORM
      setFormData({
        name: "",
        email: "",
        password: ""
      });

      // ✅ REDIRECT after 2 sec
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Registration failed");
    }

    setLoading(false);
  };

  return (
    <main>
      <section className="content">
        <div className="container4">

          <h1>Register for Updates</h1>

          <p style={{
            textAlign: "center",
            color: "#ffffff",
            maxWidth: "700px",
            margin: "0 auto 30px"
          }}>
            Sign up to receive the latest updates about projects, tutorials, and portfolio news.
          </p>

          <form className="form" onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter a secure password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {/* UI ONLY FIELDS (NOT SENT TO BACKEND) */}
            <label>Date of Birth</label>
            <input type="date" />

            <label>Interest Level</label>
            <div style={{ marginBottom: "15px" }}>
              <input type="radio" name="interest" value="Beginner" />
              <label>Beginner</label>

              <input type="radio" name="interest" value="Intermediate" />
              <label>Intermediate</label>

              <input type="radio" name="interest" value="Expert" />
              <label>Expert</label>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <input type="checkbox" required />
              <label>I agree to the terms and conditions</label>
            </div>

            <button type="submit">
              {loading ? "Registering..." : "Register"}
            </button>

          </form>

          {loading && <div className="form-loader"></div>}

          {success && (
            <p className="form-status">
              Registration successful! 🎉 Redirecting...
            </p>
          )}

          <div className="hero-image1">
            <img src={gg} alt="gg" />
          </div>

        </div>
      </section>
    </main>
  );
}

export default Register;