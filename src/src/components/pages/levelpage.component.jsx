import React from "react";
import "./levelpage.css";

export default function LevelPage({ level, selectLevel }) {
  const handleLevelSelect = (level) => {
    selectLevel(level);
  };
  return (
    <div className="container">
      <h1 className="title">Minesweeper</h1>
      <div className="level-selector">
        <label className="level">Select a difficulty level</label>
        <div className="level-buttons">
          <button
            className="level-basic-button"
            onClick={() => handleLevelSelect("1")}
            value="1"
          >
            Basic
          </button>
          <button
            className="level-medium-button"
            onClick={() => handleLevelSelect("2")}
            value="2"
          >
            Medium
          </button>
          <button
            className="level-hard-button"
            onClick={() => handleLevelSelect("3")}
            value="3"
          >
            Hard
          </button>
        </div>
      </div>
      <div className="game-info">
        {" "}
        This game was developed by Diogo Silva, João Pomar and Paulo Soares{" "}
      </div>
    </div>
  );
}
