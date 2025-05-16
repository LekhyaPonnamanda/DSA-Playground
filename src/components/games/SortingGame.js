import React, { useState } from "react";
import "../styles/SortingGame.css"; // Path from the components folder to styles

const SortingGame = () => {
  const generateArray = () => {
    const array = [];
    for (let i = 0; i < 6; i++) {
      array.push(Math.floor(Math.random() * 100) + 1);
    }
    return array;
  };

  const [array, setArray] = useState(generateArray());
  const [isSorted, setIsSorted] = useState(false);
  const [actionMessage, setActionMessage] = useState("Click to start sorting");

  const bubbleSort = async () => {
    let arr = [...array];
    let len = arr.length;
    let swapped;

    setActionMessage("Sorting...");

    for (let i = 0; i < len - 1; i++) {
      swapped = false;
      for (let j = 0; j < len - i - 1; j++) {
        // Highlight the two elements being compared
        setActionMessage(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        setArray([...arr]);
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Slow down comparison to make it very clear

        if (arr[j] > arr[j + 1]) {
          // Swap elements and highlight the action
          setActionMessage(`Swapping ${arr[j]} and ${arr[j + 1]}`);
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          setArray([...arr]);
          await new Promise((resolve) => setTimeout(resolve, 2000)); // Slow down swap to make it visually clearer
        }
      }

      if (!swapped) break;
    }

    setIsSorted(true);
    setActionMessage("Sorting Complete!");
  };

  return (
    <div className="sorting-container">
      <h1>Sorting Game</h1>
      <div className="array-container">
        {array.map((num, index) => (
          <div
            key={index}
            className="array-item"
            style={{
              height: `${num * 3}px`,
              backgroundColor: isSorted ? "#2ecc71" : "#3498db", // Change color once sorted
            }}
          >
            {num}
          </div>
        ))}
      </div>
      <div className="action-message">
        <p>{actionMessage}</p>
      </div>
      <div className="buttons">
        <button onClick={bubbleSort} disabled={isSorted}>
          {isSorted ? "Sorted!" : "Sort"}
        </button>
        <button
          onClick={() => {
            setArray(generateArray());
            setIsSorted(false);
            setActionMessage("Click to start sorting");
          }}
        >
          Generate New Array
        </button>
      </div>
    </div>
  );
};

export default SortingGame;
