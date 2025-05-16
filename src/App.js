import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import GraphGame from "./components/games/GraphGame";
import HashMapGame from "./components/games/HashMapGame";
import LinkedListGame from "./components/games/LinkedListGame";
import QueueGame from "./components/games/QueueGame";
import SegmentTreesGame from "./components/games/SegmentTreesGame";
import SortingGame from "./components/games/SortingGame";
import StackGame from "./components/games/StackGame";
import Navbar from "./components/Navbar"; // Import Navbar
import PlayAndLearn from "./components/PlayAndLearn";

const App = () => {
  return (
    <Router>
      <Navbar /> {/* Render Navbar */}
      <Routes>
        <Route path="/" element={<PlayAndLearn />} />
        <Route path="/stack-game" element={<StackGame />} />
        <Route path="/queue-game" element={<QueueGame />} />
        <Route path="/graph-game" element={<GraphGame />} />
        <Route path="/hashmap-game" element={<HashMapGame />} />
        <Route path="/sorting-game" element={<SortingGame />} />
        <Route path="/linkedlist-game" element={<LinkedListGame />} />
        <Route path="/segmenttrees-game" element={<SegmentTreesGame />} />
      </Routes>
    </Router>
  );
};

export default App;
