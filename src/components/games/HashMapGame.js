import { useState } from "react";
import "../styles/HashMapGame.css";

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

    if (!newTable[index]) {
      // Create a new bucket if empty
      newTable[index] = [{ key, values: [value] }];
    } else {
      // Check if key already exists in the bucket
      const existing = newTable[index].find((item) => item.key === key);
      if (existing) {
        existing.values.push(value); // Append value to existing key
      } else {
        newTable[index].push({ key, values: [value] }); // New key in same bucket
      }
    }

    setHashMap(newTable);
    setKey("");
    setValue("");
    setSearchResult(""); // Clear previous search result
  };

  // Search for a Key
  const searchKeyValue = () => {
    if (searchKey === "") {
      setSearchResult("Please enter a key to search!");
      return;
    }

    const index = hashFunction(searchKey);
    const bucket = hashMap[index];

    if (bucket) {
      const found = bucket.find((item) => item.key === searchKey);
      if (found) {
        setSearchResult(`Found: [ ${found.values.join(", ")} ]`);
      } else {
        setSearchResult("Not Found");
      }
    } else {
      setSearchResult("Not Found");
    }
  };

  return (
    <div className="hashmap-container">
      <h2>HashMap Visualization Game</h2>
      <p>Insert key-value pairs into the hash map and see how collisions and multiple values are handled!</p>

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
        <p className="search-result">{searchResult}</p>
      </div>

      {/* HashMap Table Display */}
      <div className="hashmap-table">
        {hashMap.map((bucket, index) => (
          <div key={index} className="hashmap-bucket">
            <strong>{index}</strong>
            <div className="bucket-values">
              {bucket ? (
                bucket.map((item, idx) => (
                  <div key={idx} className="hashmap-item">
                    <strong>Key: {item.key}</strong> → Values: [ {item.values.join(", ")} ]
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
