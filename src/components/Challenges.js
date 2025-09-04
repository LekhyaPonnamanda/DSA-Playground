import TopicCard from "./Challenges/TopicCard";
import questions from "./Challenges/questions";
import "./styles/Challenges.css";

function Challenges() {
  return (
    <div className="challenges-container">
      <h2 className="challenges-title">Take Challenges & Improve Your Problem-Solving Skills!</h2>
      <div className="topics-grid">
        {questions.map((topic, index) => (
          <TopicCard key={index} title={topic.topic} questions={topic.questions} />
        ))}
      </div>
    </div>
  );
}

export default Challenges;
