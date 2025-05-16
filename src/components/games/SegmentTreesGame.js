import React, { useState } from "react";
import './../styles/SegmentTreesGame.css'; // Correct path

const SegmentTreesGame = () => {
  const [tree, setTree] = useState([]);
  const [array, setArray] = useState([0, 0, 0, 0, 0, 0, 0, 0]); // Initial array
  const [index, setIndex] = useState(null);
  const [value, setValue] = useState(null);
  const [rangeQuery, setRangeQuery] = useState({ start: 0, end: 0 });
  const [rangeSum, setRangeSum] = useState(null);

  // Function to build the segment tree
  const buildSegmentTree = (arr) => {
    const tree = Array(arr.length * 4).fill(0);
    const build = (node, start, end) => {
      if (start === end) {
        tree[node] = arr[start];
      } else {
        const mid = Math.floor((start + end) / 2);
        build(2 * node + 1, start, mid);
        build(2 * node + 2, mid + 1, end);
        tree[node] = tree[2 * node + 1] + tree[2 * node + 2]; // Sum operation
      }
    };
    build(0, 0, arr.length - 1);
    return tree;
  };

  // Function to update the segment tree
  const updateSegmentTree = (node, start, end, idx, val) => {
    if (start === end) {
      tree[node] = val;
    } else {
      const mid = Math.floor((start + end) / 2);
      if (start <= idx && idx <= mid) {
        updateSegmentTree(2 * node + 1, start, mid, idx, val);
      } else {
        updateSegmentTree(2 * node + 2, mid + 1, end, idx, val);
      }
      tree[node] = tree[2 * node + 1] + tree[2 * node + 2]; // Sum operation
    }
  };

  // Function to query the sum of a range in the segment tree
  const querySegmentTree = (node, start, end, L, R) => {
    if (R < start || end < L) {
      return 0; // Out of range
    }
    if (L <= start && end <= R) {
      return tree[node]; // Total range is inside the query range
    }
    const mid = Math.floor((start + end) / 2);
    const leftQuery = querySegmentTree(2 * node + 1, start, mid, L, R);
    const rightQuery = querySegmentTree(2 * node + 2, mid + 1, end, L, R);
    return leftQuery + rightQuery;
  };

  // Handle update and re-build the segment tree
  const handleUpdate = () => {
    if (index !== null && value !== null) {
      const updatedArray = [...array];
      updatedArray[index] = value; // Update the array
      const updatedTree = buildSegmentTree(updatedArray);
      setArray(updatedArray);
      setTree(updatedTree);
    }
  };

  // Handle range query
  const handleRangeQuery = () => {
    const sum = querySegmentTree(0, 0, array.length - 1, rangeQuery.start, rangeQuery.end);
    setRangeSum(sum);
  };

  // Function to visualize the segment tree in a more readable way
  const renderSegmentTree = () => {
    return (
      <div className="segment-tree-visual">
        {tree.map((node, index) => (
          <div key={index} className="tree-node">
            {node}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="segment-tree-container">
      <h2>Segment Tree Game</h2>
      <div className="array-display">
        <h3>Array: {array.join(", ")}</h3>
      </div>
      <div className="inputs">
        <input
          type="number"
          placeholder="Enter index to update"
          value={index || ""}
          onChange={(e) => setIndex(Number(e.target.value))}
        />
        <input
          type="number"
          placeholder="Enter value to update"
          value={value || ""}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <button onClick={handleUpdate}>Update Index</button>
      </div>
      <div className="range-query">
        <input
          type="number"
          placeholder="Range start"
          value={rangeQuery.start}
          onChange={(e) => setRangeQuery({ ...rangeQuery, start: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Range end"
          value={rangeQuery.end}
          onChange={(e) => setRangeQuery({ ...rangeQuery, end: Number(e.target.value) })}
        />
        <button onClick={handleRangeQuery}>Query Range</button>
      </div>

      {rangeSum !== null && (
        <div className="range-result">
          <h3>Range Sum: {rangeSum}</h3>
        </div>
      )}

      <h3>Segment Tree Visualization:</h3>
      {renderSegmentTree()}
    </div>
  );
};

export default SegmentTreesGame;
