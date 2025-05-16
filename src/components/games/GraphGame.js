import * as d3 from "d3";
import React, { useEffect, useState } from "react";
import "../styles/GraphGame.css"; // Ensure correct path

const GraphGame = () => {
  const [traversal, setTraversal] = useState([]);
  const [graphData, setGraphData] = useState(null);
  const [nodesSelection, setNodesSelection] = useState(null);
  const [startNode, setStartNode] = useState(null);

  useEffect(() => {
    const data = {
      nodes: [{ id: "A" }, { id: "B" }, { id: "C" }, { id: "D" }, { id: "E" }],
      links: [
        { source: "A", target: "B" },
        { source: "A", target: "C" },
        { source: "B", target: "D" },
        { source: "C", target: "E" },
        { source: "D", target: "E" },
      ],
    };
    setGraphData(data);

    const svg = d3.select("#graph")
      .html("") // Clear previous SVG
      .append("svg")
      .attr("width", 400)
      .attr("height", 300);

    const simulation = d3.forceSimulation(data.nodes)
      .force("link", d3.forceLink(data.links).id(d => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(200, 150));

    const link = svg.append("g")
      .selectAll("line")
      .data(data.links)
      .enter().append("line")
      .attr("stroke", "#999")
      .attr("stroke-width", 2);

    const node = svg.append("g")
      .selectAll("circle")
      .data(data.nodes)
      .enter().append("circle")
      .attr("r", 20)
      .attr("fill", "#3498db") // Default: Blue (Unvisited)
      .call(drag(simulation))
      .on("click", (event, d) => {
        setStartNode(d.id);
        startDFS(d.id, data, node);
      });

    setNodesSelection(node);

    const text = svg.append("g")
      .selectAll("text")
      .data(data.nodes)
      .enter().append("text")
      .attr("dy", 5)
      .attr("dx", -5)
      .text(d => d.id)
      .attr("fill", "#fff");

    simulation.on("tick", () => {
      link.attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      node.attr("cx", d => d.x)
        .attr("cy", d => d.y);

      text.attr("x", d => d.x)
        .attr("y", d => d.y);
    });

    function drag(simulation) {
      return d3.drag()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        });
    }
  }, []);

  const startDFS = (startNode, data, nodes) => {
    if (!data || !nodes) return;
    
    setTraversal([]);
    let visited = new Set();
    let order = [];

    nodes.attr("fill", "#3498db"); // Reset all to Blue (Unvisited)

    const dfsRecursive = (node, delay) => {
      if (visited.has(node)) return;
      visited.add(node);
      order.push(node);

      setTimeout(() => {
        nodes.filter(d => d.id === node).attr("fill", "orange"); // 🟠 "Currently Visiting"
        setTraversal([...order]);
      }, delay);

      let neighbors = data.links
        .filter(link => link.source.id === node || link.target.id === node)
        .map(link => (link.source.id === node ? link.target.id : link.source.id));

      let nextDelay = delay + 1000;
      neighbors.forEach(neighbor => dfsRecursive(neighbor, nextDelay));

      setTimeout(() => {
        nodes.filter(d => d.id === node).attr("fill", "green"); // 🟢 "Fully Visited"
      }, nextDelay + 500);
    };

    dfsRecursive(startNode, 1000);
  };

  return (
    <div className="graph-game-container">
      <h1>📈 Graph Game</h1>
      <p>Click on a node to perform DFS traversal step-by-step.</p>
      
      <div className="game-content">
        <div id="graph"></div>

        <div className="right-section">
          <div className="traversal-output">
            <h3>Traversal Order:</h3>
            <p>{traversal.length > 0 ? traversal.join(" → ") : "Click a node to start DFS"}</p>
          </div>

          <div className="legend">
            <h3>Legend:</h3>
            <div className="legend-row">
              <div className="legend-item">
                <span className="legend-circle" style={{ backgroundColor: "#3498db" }}></span>
                Unvisited
              </div>
              <div className="legend-item">
                <span className="legend-circle" style={{ backgroundColor: "orange" }}></span>
                Currently Visiting
              </div>
              <div className="legend-item">
                <span className="legend-circle" style={{ backgroundColor: "green" }}></span>
                Fully Visited
              </div>
            </div>
          </div>

          {startNode && (
            <button className="restart-button" onClick={() => startDFS(startNode, graphData, nodesSelection)}>
              🌲 Restart DFS from {startNode}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GraphGame;
