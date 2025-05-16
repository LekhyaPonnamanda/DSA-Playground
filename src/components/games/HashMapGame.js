import React, { useState } from "react";
import "../styles/HashMapGame.css"; // Corrected import path

const HashMapGame = () => {
  const [hashMap, setHashMap] = useState(Array(10).fill(null)); // Hash Table of size 10
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [searchResult, setSearchResult] = useState("");

  // Hash Function (Simple Modulo)
  const hashFunction = (key) => parseInt(key) % 10;

  // Insert Key-Value Pair
  const insertKeyValue = () => {
    if (key === "" || value === "") return;
    const index = hashFunction(key);
    let newTable = [...hashMap];

    // Handle Collision using Chaining (Linked List)
    if (!newTable[index]) {
      newTable[index] = [{ key, value }];
    } else {
      newTable[index].push({ key, value });
    }

    setHashMap(newTable);
    setKey("");
    setValue("");
  };

  // Search for a Key
  const searchKeyValue = () => {
    const index = hashFunction(searchKey);
    const bucket = hashMap[index];

    if (bucket) {
      const found = bucket.find((item) => item.key === searchKey);
      setSearchResult(found ? `Found: ${found.value}` : "Not Found");
    } else {
      setSearchResult("Not Found");
    }
  };

  return (
    <div className="hashmap-container">
      <h2>HashMap Visualization Game</h2>

      {/* Instructions */}
      <p>Insert key-value pairs into the hash map and see how collisions are handled!</p>

      {/* Insert Section */}
      <div className="input-section">
        <input
          type="number"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter Key (Number)"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter Value (String)"
        />
        <button onClick={insertKeyValue}>Insert</button>
      </div>

      {/* Search Section */}
      <div className="input-section">
        <input
          type="number"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          placeholder="Search Key"
        />
        <button onClick={searchKeyValue}>Search</button>
        <p>{searchResult}</p>
      </div>

      {/* HashMap Table Display */}
      <div className="hashmap-table">
        {hashMap.map((bucket, index) => (
          <div key={index} className="hashmap-bucket">
            <strong>{index}</strong> {/* Display the index */}
            <div className="bucket-values">
              {bucket ? (
                bucket.map((item, idx) => (
                  <div key={idx} className="hashmap-item">
                    <strong>Key: {item.key}</strong> - Value: {item.value}
                  </div>
                ))
              ) : (
                <div className="empty">Empty</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HashMapGame;
