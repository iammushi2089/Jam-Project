import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // ✅ for register
  const [isRegister, setIsRegister] = useState(false); // ✅ toggle mode

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        // ✅ REGISTER FLOW
        await API.post("/auth/register", {
          name,
          email,
          password,
        });

        // auto login after register
        await login(email, password);

        alert("Account created!");
        navigate("/");
      } else {
        // ✅ LOGIN FLOW
        await login(email, password);
        alert("Login successful!");
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      // 🔥 This will show the actual error message from the backend!
      const backendMessage = err.response?.data?.message;
      alert(backendMessage || (isRegister ? "Registration failed" : "Invalid credentials"));
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">
        <h1 className="login-title">
          {isRegister ? "Create Account 🚀" : "Welcome Back 👟"}
        </h1>

        <p className="login-subtitle">
          {isRegister ? "Join ShoeHaven today" : "Login to ShoeHaven"}
        </p>

        <form className="form" onSubmit={handleSubmit}>

          {/* ✅ SHOW ONLY IN REGISTER */}
          {isRegister && (
            <>
              <label>Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>

          {/* 🔥 TOGGLE */}
          <p className="login-register-text">
            {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
            <span
              className="register-link"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Register"}
            </span>
          </p>

        </form>
      </div>

    </div>
  );
}

export default Login;