import React from "react";
import "./gamestatus.css";
import { useEffect } from "react";
import { useState } from "react";

export default function GameStatus({ gameStatus, handleCheatWin }) {
  // Estado para controlar se o pop-up já apareceu: TRUE se já apareceu, FALSE se não
  const [popUp, setPopUp] = useState(false);

  // useEffect para fazer reset  do estado do pop-up quando o status do jogo é "playing"
  useEffect(() => {
    if (gameStatus === "playing") 
      setPopUp(false);
  }, [gameStatus]);

  // Função para fechar o pop-up
  const handleCloseGameStatus = () => {
    setPopUp(true);
  };

  // Renderização condicional do pop-up
  if (!popUp && gameStatus !== "playing" && gameStatus !== "stopped") {
    return (
      <div className="game-status-popup">
        <h1>{gameStatus === "lost" ? "Game Over" : "You Won!"}</h1>
        <button onClick={handleCloseGameStatus}>Close</button>
      </div>
    );
  } else {
    // Retorna null para não renderizar nada se nenhum pop-up for necessário
    return null;
  }
}
