import React from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Home.css"; // Import styles

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Welcome to DSA Interactive Learning!</h1>
      <p>Play fun and interactive games to master Data Structures and Algorithms.</p>
      
      <div className="cards">
        <div className="card" onClick={() => navigate("/visualize")}>
          <h2>📊 Visualize DSA</h2>
          <p>Understand algorithms with interactive visualizations.</p>
        </div>

        <div className="card" onClick={() => navigate("/play")}>
          <h2>🎮 Play & Learn</h2>
          <p>Engage with problem-solving games.</p>
        </div>

        <div className="card" onClick={() => navigate("/challenges")}>
          <h2>🚀 Improve Skills</h2>
          <p>Strengthen your DSA concepts with challenges.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
