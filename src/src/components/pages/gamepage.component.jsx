import React, { useState, useEffect } from "react";
import "./gamepage.css";
import Timer from "../timer/timer.component";
import Celula from "../celula/celula.component";
import bombImage from "../../assets/bomb.png";
import redflag from "../../assets/red-flag.png";
import clock from "../../assets/clock.png";
import questionmark from "../../assets/question-mark.png";
import GameStatus from "../gamestatus/gamestatus.component";

export default function GamePage({
  level,
  selectLevel,
  onGameStart,
  bombCount,
  celulas,
  handleClickLeft,
  handleClickRight,
  gameStatus,
  setGameStatus,
}) {
  // Estado para controlar a contagem de bandeiras restantes
  const [flagCount, setFlagCount] = useState(bombCount);

  // Função para selecionar o nível e parar o jogo
  const handleLevelSelect = (level) => {
    selectLevel(level);
    setGameStatus("stopped");
  };

  // Interligação dos níveis para os nomes correspondentes
  const levelNames = {
    1: "Basic",
    2: "Medium",
    3: "Hard",
  };

  // useEffect para fazer reset à contagem de bandeiras quando o estado do jogo muda
  useEffect(() => {
    if (gameStatus === "playing" || gameStatus === "stopped") {
      setFlagCount(bombCount);
    }
  }, [gameStatus]);

  // Função para lidar com o temporizador
  const handleTimer = (time) => {
    // Função de callback para lidar com o tempo
  };

  return (
    <div className={`container ${levelNames[level]}`}>
      <div className="title-level">
        <h1 className="title">Minesweeper</h1>
        <h1 className="subtitle" onClick={() => handleLevelSelect("0")}>
          Level: <span className="underlined">{levelNames[level]}</span>
          <a> - {bombCount}</a>
          <img className="img" src={bombImage} alt="Bomb" />
        </h1>
      </div>

      <div className="game-panel">
        {/* Componente de status do jogo */}
        <GameStatus gameStatus={gameStatus}/>
        <div className="inside-panel">
          <div className={`mineMap ${levelNames[level]}`}>
            {/* Mapeamento das células para o componente Celula */}
            {celulas.map((celula) => (
              <Celula
                key={celula.id}
                celula={celula}
                handleClickLeft={handleClickLeft}
                handleClickRight={handleClickRight}
                setGameStatus={setGameStatus}
                flagCount={flagCount}
                setFlagCount={setFlagCount}
                gameStatus={gameStatus}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="control-panel">
        <div className="timer-info">
          <a className="timer-info-item">
            <img src={clock} alt="clock" /> Timer{" "}
          </a>
          <a className="timer timer-info-item">
            <Timer onTimer={handleTimer} gameStatus={gameStatus} />
          </a>
        </div>

        <div className="buttonContainer">
          <button className="toggleButton" type="button" onClick={onGameStart}>
            {(gameStatus === "playing" && "Stop Game") ||
              (gameStatus === "stopped" && "Start Game") ||
              (gameStatus === "won" && "Play Again") ||
              (gameStatus === "lost" && "Try Again")}
          </button>
        </div>

        <div className="flags-info">
          <a className="flags-info-item">
            Flags
            <img src={redflag} alt="redflag" />{" "}
          </a>
          <a className="flagNum info-item">{flagCount}</a>
        </div>
      </div>

      <br></br>
      <div className="legend">
        Mine here: <img src={redflag} alt="Mine Flag" /> || Possible mine:{" "}
        <img src={questionmark} alt="Possible Mine" />
      </div>
      <div className="game-info">
        This game was developed by Diogo Silva, João Pomar and Paulo Soares
      </div>
    </div>
  );
}
