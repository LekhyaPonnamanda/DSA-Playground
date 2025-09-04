import { useState } from "react";
import "../styles/TopicCard.css";

function TopicCard({ title, questions }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="topic-card">
      <h3 onClick={() => setIsOpen(!isOpen)} className="topic-title">
        {title} {isOpen ? "▲" : "▼"}
      </h3>
      {isOpen && (
        <ul>
          {questions.map((q, idx) => (
            <li key={idx}>
              <a href={q.link} target="_blank" rel="noopener noreferrer">
                {q.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TopicCard;
