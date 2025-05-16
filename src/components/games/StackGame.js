import React, { useState } from "react";
import "../styles/StackGame.css";

const StackGame = () => {
  const [stack, setStack] = useState([]);
  const [poppedItems, setPoppedItems] = useState([]); // Store popped elements
  const [inputValue, setInputValue] = useState("");

  // Push operation
  const handlePush = () => {
    if (inputValue.trim() === "") return;
    setStack([...stack, inputValue]);
    setInputValue(""); // Clear input after pushing
  };

  // Pop operation
  const handlePop = () => {
    if (stack.length === 0) return;
    const poppedElement = stack[stack.length - 1]; // Get the last element
    setStack(stack.slice(0, -1)); // Remove the last element (LIFO)
    setPoppedItems([poppedElement, ...poppedItems]); // Add it to popped list
  };

  // Reset Stack
  const handleReset = () => {
    setStack([]);
    setPoppedItems([]); // Clear popped elements as well
  };

  return (
    <div className="stack-game-container">
      <h1>Stack Game (LIFO)</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Enter value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handlePush} className="push-btn">Push</button>
        <button onClick={handlePop} className="pop-btn">Pop</button>
        <button onClick={handleReset} className="reset-btn">Reset</button>
      </div>

      <div className="stack-wrapper">
        {/* Stack Container */}
        <div className="stack-container">
          <h2>Stack</h2>
          {stack.length === 0 ? (
            <p className="empty-message">Stack is empty</p>
          ) : (
            stack.map((item, index) => (
              <div key={index} className="stack-item">
                {item}
              </div>
            ))
          )}
        </div>

        {/* Popped Elements Container */}
        <div className="popped-container">
          <h2>Popped Elements</h2>
          {poppedItems.length === 0 ? (
            <p className="empty-message">No popped elements</p>
          ) : (
            poppedItems.map((item, index) => (
              <div key={index} className="popped-item">
                {item}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default StackGame;
