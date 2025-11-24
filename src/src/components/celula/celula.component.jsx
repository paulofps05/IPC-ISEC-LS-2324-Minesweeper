import React, { useEffect, useState } from "react";
import "./celula.css";
import bombImage from "../../assets/bomb.png";
import redflag from "../../assets/red-flag.png";
import redflagInversed from "../../assets/red-flagInversed.png";
import questionmark from "../../assets/question-mark.png";

export default function Celula({
  tipo,
  celula,
  handleClickLeft,
  handleClickRight,
  setGameStatus,
  gameStatus,
  flagCount,
  setFlagCount,
}) {
  
  const [rightClickState, setRightClickState] = useState("normal");
 
  const [flipped, setFlipped] = useState(false);
 
  const [color, setColor] = useState("");


  let imageBACK = "";
  if (celula.tipo === "bomba") {
    imageBACK = bombImage;
  }

  // Função para lidar com o clique esquerdo
  const handleClickLeftLocal = (e) => {
    e.preventDefault();
    if (gameStatus === "playing" && !flipped) {
      if (rightClickState !== "mine") {
        handleClickLeft(celula);
        if (celula.tipo === "bomba") {
          setGameStatus("lost"); // game over
        }
      }
    }
    if (rightClickState !== "normal") return;
    if (celula.adjacents > 0) {
      return;
    }
  };

  // Função para lidar com o clique direito
  const handleClickRightLocal = (e) => {
    e.preventDefault();
    if (gameStatus !== "playing") return;
    if (!flipped) {
      if (rightClickState === "normal") {
        if (flagCount > 0) {
          setRightClickState("mine");
          celula.rightClickState = "mine";
          setFlagCount(flagCount - 1);
        } else {
          setRightClickState("possibleMine");
          celula.rightClickState = "possibleMine";
        }
      } else if (rightClickState === "mine") {
        setRightClickState("possibleMine");
        celula.rightClickState = "possibleMine";
        setFlagCount(flagCount + 1);
      } else {
        setRightClickState("normal");
        celula.rightClickState = "normal";
      }
    }
  };

  // useEffect para atualizar o clique direito com base no estado
  useEffect(() => {
    if (rightClickState === "mine") handleClickRight(celula);
  }, [rightClickState]);

  // useEffect para definir a cor com base nos adjacentes
  useEffect(() => {
    if (celula.adjacents == 1) setColor("one");
    else if (celula.adjacents == 2) setColor("two");
    else if (celula.adjacents == 3) setColor("three");
    else if (celula.adjacents == 4) setColor("four");
    else if (celula.adjacents == 5) setColor("five");

    if (gameStatus === ("playing" || "stopped")) {
      setRightClickState("normal");
      celula.rightClickState = "normal";
    }
  }, [gameStatus]);

  // useEffect para atualizar o estado flipped com base na célula
  useEffect(() => {
    if (celula.flipped == true) setFlipped(true);
    else setFlipped(false);
  }, [celula.flipped]);

  return (
    <div
      className={`cell ${(flipped ? "flipped" : "")} ${(gameStatus === "playing" && (flipped ? "pointer activeLIGHT" : "pointer"))}`}
      data-logo={celula.tipo}
      data-adjacents={celula.adjacents}
      onClick={handleClickLeftLocal}
      onContextMenu={(e) => {
        e.preventDefault();
        handleClickRightLocal(e);
      }}
    >
      <div className={`cell-back ${(flipped && celula.rightClickState === "mine" && celula.tipo === "bomba") ? "green" : ""} ${(flipped && gameStatus === "lost" && celula.tipo === "bomba") ? "blink" : ""}`}>
        {celula.adjacents == 0 && <img className="cell-backIMG" src={imageBACK}></img>}
        {celula.adjacents != 0 && <a className={color}>{celula.adjacents}</a>}
      </div>
      <div className={`cell-front ${(gameStatus === "playing" ? "activeDARK" : "")}`}>
        <img className="cell-frontIMG" src=""></img>
      </div>
      {/* Renderizar diferentes símbolos com base no estado */}
      {(rightClickState === "mine" && gameStatus !== "stopped" && !flipped && (
        <span>
          <img src={redflag} alt="flag" />
        </span>
      ))}
      {rightClickState === "possibleMine" && !flipped && (
        <span>
          <img src={questionmark} alt="?" />
        </span>
      )}
    </div>
  );
}
