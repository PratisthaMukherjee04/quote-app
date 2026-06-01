import { useNavigate } from "react-router-dom";

import "../styles/home.css";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home-container">

      <div className="home-content">

        <h1 className="home-title">
          ✨ EchoLines
        </h1>

        <p className="home-subtitle">

          A dreamy little space to save thoughts,
          emotions, wisdom, chaos, heartbreak,
          motivation, and the beautifully dramatic
          lines life leaves behind.

        </p>

        <div className="home-buttons">

          <button
            className="home-button"
            onClick={() => navigate("/register")}
          >
            🚀 Get Started
          </button>

          <button
            className="home-button"
            onClick={() => navigate("/login")}
          >
            🔐 Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;