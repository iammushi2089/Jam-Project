import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import GameModal from "./GameModal";


function Header() {

  const location = useLocation();
  const [activeNav, setActiveNav] = useState("");
  const [theme, setTheme] = useState("dark");
  const [gameOpen, setGameOpen] = useState(false);

  // Load saved theme
  useEffect(() => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.body.classList.add("light-mode");
      setTheme("light");
    }

  }, []);

  function toggleTheme() {

    if (theme === "dark") {
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
      setTheme("light");
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
      setTheme("dark");
    }

  }

  return (
    <header>
      <div className="container">

        <Link className="logo" to="/">
          ShoeHaven
        </Link>

        <nav>
          <ul>

            <li>
              <Link
                to="/"
                className={location.pathname === "/" ? "active" : ""}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className={location.pathname === "/about" ? "active" : ""}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className={location.pathname === "/contact" ? "active" : ""}
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                className={location.pathname === "/register" ? "active" : ""}
              >
                Register
              </Link>
            </li>
            

            <li>
              <Link
                to="/create-post"
                className={location.pathname === "/create-post" ? "active" : ""}
              >
                Create Post
              </Link>
            </li>

            <li>
              <Link
                to="/profile"
                className={location.pathname === "/profile" ? "active" : ""}
              >
                Profile
              </Link>
            </li>

            <li>
              <Link
                to="/admin"
                className={location.pathname === "/admin" ? "active" : ""}
              >
                Admin
              </Link>
            </li>

            <li>
              <button
                id="gameNav"
                className={activeNav === "game" ? "active" : ""}
                onClick={() => {
                  setGameOpen(true);
                  setActiveNav("game");
                }}
              >
                Game
              </button>
            </li>

            <li>
              <button onClick={toggleTheme}>
                {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
            </li>

          </ul>
        </nav>

      </div>

      <GameModal open={gameOpen} onClose={() => setGameOpen(false)} />

    </header>
  );
}

export default Header;