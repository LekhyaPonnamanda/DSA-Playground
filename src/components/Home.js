import { useNavigate } from "react-router-dom";
import "./styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Welcome to DSA Playground!</h1>
      <p>Learn and master Data Structures & Algorithms with interactive games and challenges.</p>

      <div className="cards">
        <div className="card play" onClick={() => navigate("/play")}>
          <h2>🎮 Play & Learn</h2>
          <p>Engage with interactive problem-solving games.</p>
        </div>

        <div className="card challenges" onClick={() => navigate("/challenges")}>
          <h2>🚀 Improve Skills</h2>
          <p>Strengthen your DSA concepts with challenges and topic-wise questions.</p>
        </div>

        <div className="card resources" onClick={() => navigate("/resources")}>
          <h2>📚 Resources</h2>
          <p>Access tutorials, reference websites, videos, and PDFs to master DSA.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
