import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";

import Challenges from "./components/Challenges";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import PlayAndLearn from "./components/PlayAndLearn";
import Resources from "./components/Resources/Resources"; // New Resources page
import VisualizeDSA from "./components/VisualizeDSA";

// Game components
import GraphGame from "./components/games/GraphGame";
import HashMapGame from "./components/games/HashMapGame";
import LinkedListGame from "./components/games/LinkedListGame";
import QueueGame from "./components/games/QueueGame";
import SegmentTreesGame from "./components/games/SegmentTreesGame";
import SortingGame from "./components/games/SortingGame";
import StackGame from "./components/games/StackGame";

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/visualize" element={<VisualizeDSA />} />
          <Route path="/play" element={<PlayAndLearn />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/resources" element={<Resources />} /> {/* New route */}

          {/* Game Routes */}
          <Route path="/stack-game" element={<StackGame />} />
          <Route path="/queue-game" element={<QueueGame />} />
          <Route path="/graph-game" element={<GraphGame />} />
          <Route path="/hashmap-game" element={<HashMapGame />} />
          <Route path="/sorting-game" element={<SortingGame />} />
          <Route path="/linkedlist-game" element={<LinkedListGame />} />
          <Route path="/segmenttrees-game" element={<SegmentTreesGame />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
