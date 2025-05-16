import React from "react";
import { FaBars, FaCubes, FaList, FaProjectDiagram, FaSort, FaThList, FaTree } from "react-icons/fa"; // Import icons (FaSort for Sorting, FaList for LinkedList, FaTree for Segment Tree)
import { Link } from "react-router-dom";
import "./styles/PlayAndLearn.css"; // Import the CSS file for styling

const PlayAndLearn = () => {
  return (
    <div className="play-container">
      <h2 className="play-title">Play and Learn</h2>
      <div className="play-card-container">
        {/* Stack Game Card */}
        <Link to="/stack-game" className="play-card stack">
          <FaCubes className="card-icon" /> Stack
        </Link>

        {/* Queue Game Card */}
        <Link to="/queue-game" className="play-card queue">
          <FaBars className="card-icon" /> Queue
        </Link>

        {/* Graph Game Card */}
        <Link to="/graph-game" className="play-card graph">
          <FaProjectDiagram className="card-icon" /> Graph
        </Link>

        {/* Hash Map Game Card */}
        <Link to="/hashmap-game" className="play-card hashmap">
          <FaThList className="card-icon" /> Hash Map
        </Link>

        {/* Sorting Game Card */}
        <Link to="/sorting-game" className="play-card sorting">
          <FaSort className="card-icon" /> Sorting
        </Link>

        {/* Linked List Game Card */}
        <Link to="/linkedlist-game" className="play-card linkedlist">
          <FaList className="card-icon" /> Linked List
        </Link>

        {/* Segment Tree Game Card */}
        <Link to="/segmenttrees-game" className="play-card segmenttree">
          <FaTree className="card-icon" /> Segment Tree
        </Link>
      </div>
    </div>
  );
};

export default PlayAndLearn;
