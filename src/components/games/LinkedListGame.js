import React, { useState } from "react";
import "../styles/LinkedListGame.css"; // Path to the CSS file

const LinkedListGame = () => {
  const [linkedList, setLinkedList] = useState([]);
  const [newNodeValue, setNewNodeValue] = useState("");
  const [operation, setOperation] = useState("");

  // Function to add a new node at the end of the linked list
  const addNode = () => {
    const newNode = { value: newNodeValue, next: null };
    if (linkedList.length === 0) {
      setLinkedList([newNode]);
    } else {
      const updatedList = [...linkedList];
      updatedList[updatedList.length - 1].next = newNode;
      setLinkedList([...updatedList, newNode]);
    }
    setNewNodeValue("");
  };

  // Function to delete the last node
  const deleteNode = () => {
    const updatedList = [...linkedList];
    updatedList.pop();
    setLinkedList(updatedList);
  };

  // Function to visualize traversal
  const traverseList = () => {
    let traversalPath = linkedList.map((node) => node.value).join(" → ");
    setOperation(`Traversal: ${traversalPath}`);
  };

  return (
    <div className="linkedlist-container">
      <h1>Linked List Game</h1>

      <div className="input-container">
        <input
          type="text"
          value={newNodeValue}
          onChange={(e) => setNewNodeValue(e.target.value)}
          placeholder="Enter new node value"
        />
        <button onClick={addNode}>Add Node</button>
      </div>

      <div className="operations">
        <button onClick={deleteNode}>Delete Last Node</button>
        <button onClick={traverseList}>Traverse List</button>
      </div>

      <div className="linked-list">
        <div className="nodes">
          {linkedList.map((node, index) => (
            <div key={index} className="node">
              {node.value}
              {index < linkedList.length - 1 && <span> → </span>}
            </div>
          ))}
        </div>
      </div>

      {operation && <div className="operation-info">{operation}</div>}
    </div>
  );
};

export default LinkedListGame;
