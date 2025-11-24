import { useState, useEffect } from "react";
import React from "react";

export default function Timer({ onTimer, gameStatus }) {
  // Estado para controlar os segundos do temporizador
  const [seconds, setSeconds] = useState(0);
  // Estado para armazenar o ID do intervalo para limpar posteriormente
  const [idInterval, setIdInterval] = useState(null);

  // useEffect para iniciar ou parar o temporizador com base no estado do jogo
  useEffect(() => {
    if (gameStatus === "playing") {
      // Se o jogo está em andamento,faz reset os segundos e inicia um novo intervalo
      setSeconds(0);
      const interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
      setIdInterval(interval); // Armazena o ID do intervalo
      return () => clearInterval(interval); // Limpa o intervalo quando o componente é desmontado ou o estado do jogo muda
    } else {
      // Se o jogo não está em andamento, limpe o intervalo e resete os segundos
      clearInterval(idInterval);
      if (gameStatus === "stopped") {
        setSeconds(0);
      }
    }
  }, [gameStatus]);

  // useEffect para chamar a função de retorno quando os segundos mudam
  useEffect(() => {
    onTimer(seconds);
  }, [seconds, onTimer]);

  // Função para formatar os segundos em minutos:segundos
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  // Renderiza o tempo formatado
  return <>{formatTime(seconds)}</>;
}
