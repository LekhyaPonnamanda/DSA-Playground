import { useState } from "react";
import "../styles/StackGame.css";

const StackGame = () => {
  const [stack, setStack] = useState([]);
  const [poppedItems, setPoppedItems] = useState([]); 
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState(""); // ✅ State for error messages

  // Push operation
  const handlePush = () => {
    if (inputValue.trim() === "") {
      setError("Please enter a value before pushing!"); // ✅ Show error
      return;
    }
    setStack([...stack, inputValue]);
    setInputValue("");
    setError(""); // ✅ Clear error after successful push
  };

  // Pop operation
  const handlePop = () => {
    if (stack.length === 0) {
      setError("Cannot pop! Stack is empty."); // ✅ Show error
      return;
    }
    const poppedElement = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setPoppedItems([poppedElement, ...poppedItems]);
    setError(""); // ✅ Clear error after successful pop
  };

  // Reset Stack
  const handleReset = () => {
    setStack([]);
    setPoppedItems([]);
    setError(""); // ✅ Clear error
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

      {/* ✅ Error message */}
      {error && <p className="error-message">{error}</p>}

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
