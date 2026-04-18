import { useState, useEffect } from "react";
import Splash from "./components/Splash";
import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext"; // ✅ UNCOMMENTED
import { useLocation } from "react-router-dom";

import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {
  const [loading, setLoading] = useState(true);

  const { user } = useAuth(); // ✅ WE ARE NOW USING THE REAL AUTH CONTEXT
  // const user = true; // ❌ MOCK USER REMOVED
  
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ SPLASH FIRST
  if (loading) {
    return <Splash />;
  }

  return (
  <div className="app-wrapper">

    {/* ❌ HIDE HEADER ON LOGIN */}
    {!isLoginPage && <Header />}

    <main className="app-content">
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 

        {!user && (
          <Route path="*" element={<Navigate to="/login" />} />
        )}

        {user && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />

            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
          </>
        )}

      </Routes>
    </main>

    {/* ❌ HIDE FOOTER ON LOGIN */}
    {!isLoginPage && <Footer />}

  </div>
);
}

export default App;