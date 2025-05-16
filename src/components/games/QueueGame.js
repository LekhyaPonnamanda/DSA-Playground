import React, { useState } from "react";
import "../styles/QueueGame.css";

const QueueGame = () => {
  const [queue, setQueue] = useState([]);
  const [dequeuedItems, setDequeuedItems] = useState([]); // Store dequeued elements
  const [inputValue, setInputValue] = useState("");

  // Enqueue (Push) operation
  const handleEnqueue = () => {
    if (inputValue.trim() === "") return;
    setQueue([...queue, inputValue]);
    setInputValue(""); // Clear input after enqueueing
  };

  // Dequeue (Pop) operation
  const handleDequeue = () => {
    if (queue.length === 0) return;
    const dequeuedElement = queue[0]; // Get the front element
    setQueue(queue.slice(1)); // Remove the front element (FIFO)
    setDequeuedItems([dequeuedElement, ...dequeuedItems]); // Add to dequeued list
  };

  // Reset Queue
  const handleReset = () => {
    setQueue([]);
    setDequeuedItems([]); // Clear dequeued elements as well
  };

  return (
    <div className="queue-game-container">
      <h1>Queue Game (FIFO)</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Enter value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleEnqueue} className="enqueue-btn">Enqueue</button>
        <button onClick={handleDequeue} className="dequeue-btn">Dequeue</button>
        <button onClick={handleReset} className="reset-btn">Reset</button>
      </div>

      <div className="queue-wrapper">
        {/* Queue Container */}
        <div className="queue-container">
          <h2>Queue</h2>
          {queue.length === 0 ? (
            <p className="empty-message">Queue is empty</p>
          ) : (
            <div className="queue-items">
              {queue.map((item, index) => (
                <div key={index} className="queue-item">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dequeued Elements Container */}
        <div className="dequeued-container">
          <h2>Dequeued Elements</h2>
          {dequeuedItems.length === 0 ? (
            <p className="empty-message">No dequeued elements</p>
          ) : (
            <div className="dequeued-items">
              {dequeuedItems.map((item, index) => (
                <div key={index} className="dequeued-item">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QueueGame;
