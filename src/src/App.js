import React from "react";
import GamePage from "./components/pages/gamepage.component";
import LevelPage from "./components/pages/levelpage.component";
import { useState } from "react";
import shuffleArray from "./components/helpers/shuffleArray";

function App() {
  const [selectedLevel, setSelectedLevel] = useState("0");
  const [gameStatus, setGameStatus] = useState("stopped");
  const [bombCount, setBombCount] = useState(0);
  const [flagCount, setFlagCount] = useState(0);
  const [celulas, setCelulas] = useState([]);
  const [matriz, setMatriz] = useState([]);
  const [flippedCount, setFlippedCount] = useState(0);
  let Array = [];
  let Matriz = [];

  const handleGameStart = () => {
    if (gameStatus !== "playing") {
      setGameStatus("playing");
      let temp = celulas;
      temp = shuffleArray(temp);
      for (let i = 0; i < temp.length; i++) {
        temp[i].id = i;
        temp[i].flipped = false;
        temp[i].rightClickState = "normal";
      }
      let c = 0;

      let Row = [];
      for (let i = 0; i < levels[selectedLevel].rows; i++) {
        Row = [];
        for (let l = 0; l < levels[selectedLevel].columns; l++) {
          temp[c].coluna = l;
          temp[c].linha = i;
          Row.push(temp[c]);
          c++;
        }
        Matriz.push(Row);
      }
      setCelulas(temp);
      adjacents(Matriz);
      setGameStatus("playing");
      setFlippedCount(0);
    } else {
      let temp = celulas;
      for (let i = 0; i < temp.length; i++) {
        temp[i].flipped = false;
        temp[i].rightClickState = "normal";
      }
      setCelulas(temp);
      setGameStatus("stopped");
    }
  };

  const levels = {
    1: { rows: 9, columns: 9, bombCount: 10, flagCount: 10 },
    2: { rows: 16, columns: 16, bombCount: 40, flagCount: 40 },
    3: { rows: 16, columns: 30, bombCount: 99, flagCount: 99 }
  };

  const handleLevelSelect = (level) => {

    setSelectedLevel(level);
    switch (level) {
      case "1":
        setBombCount(10);
        setFlagCount(10);

        break;
      case "2":
        setBombCount(40);
        setFlagCount(40);
        break;
      case "3":
        setBombCount(99);
        setFlagCount(99);
        break;
      default:
        setBombCount(0);
        setFlagCount(0);
    }
    setGameStatus("stopped");
    createArray(level);
  };

  const createArray = (selectedLevel) => {
    Array = [];
    let i = 0;
    if (selectedLevel === "1") {
      for (i = 0; i < 10; i++)
        Array.push({
          id: i,
          tipo: "bomba",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
      for (; i < 9 * 9; i++)
        Array.push({
          id: i,
          tipo: "normal",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
    } else if (selectedLevel === "2") {
      for (i = 0; i < 40; i++)
        Array.push({
          id: i,
          tipo: "bomba",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
      for (; i < 16 * 16; i++)
        Array.push({
          id: i,
          tipo: "normal",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
    } else if (selectedLevel === "3") {
      for (i = 0; i < 99; i++)
        Array.push({
          id: i,
          tipo: "bomba",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
      for (; i < 16 * 30; i++)
        Array.push({
          id: i,
          tipo: "normal",
          adjacents: 0,
          linha: 0,
          coluna: 0,
          flipped: false,
          rightClickState: "normal",
        });
    } else if (selectedLevel === "0") {
      Array = [];
    }
    setCelulas(Array);
  };

  let c, l;
  const adjacents = (Matriz) => {
    let conta;
    for (l = 0; l < levels[selectedLevel].rows; l++)
      for (c = 0; c < levels[selectedLevel].columns; c++) {
        conta = 0;
        if (Matriz[l][c].tipo === "bomba") {
        } else {
          if (Matriz[l][c].tipo !== "bomba" && l === 0 && c === 0) {
            //para o [0,0]
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
          } else if (
            Matriz[l][c].tipo !== "bomba" &&
            l === levels[selectedLevel].rows - 1 &&
            c === 0
          ) {
            //para o caso [ultima linha, 0]
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
          } else if (
            Matriz[l][c].tipo !== "bomba" &&
            l === 0 &&
            c === levels[selectedLevel].columns - 1
          ) {
            //para o caso [0, ultima coluna]
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
          } else if (
            Matriz[l][c].tipo !== "bomba" &&
            l === levels[selectedLevel].rows - 1 &&
            c === levels[selectedLevel].columns - 1
          ) {
            //para o caso [ultima linha, ultima coluna]
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
          } else if (Matriz[l][c].tipo !== "bomba" && l === 0) {
            //para o caso [0, qualquer coluna]
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c + 1].tipo === "bomba") {
              conta++;
            }
          } else if (Matriz[l][c].tipo !== "bomba" && l === levels[selectedLevel].rows - 1) {
            //para o caso [ultima linha, qualquer coluna]
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c + 1].tipo === "bomba") {
              conta++;
            }
          } else if (Matriz[l][c].tipo !== "bomba" && c === 0) {
            //para o caso [qualquer linha, 0]
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c + 1].tipo === "bomba") {
              conta++;
            }
          } else if (Matriz[l][c].tipo !== "bomba" && c === levels[selectedLevel].columns - 1) {
            //para o caso [qualquer linha, ultima coluna]
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c - 1].tipo === "bomba") {
              conta++;
            }
          } else {
            //para qualquer outro caso
            if (Matriz[l][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l - 1][c + 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c - 1].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c].tipo === "bomba") {
              conta++;
            }
            if (Matriz[l + 1][c + 1].tipo === "bomba") {
              conta++;
            }
          }
          if (conta === 0) {
            Matriz[l][c].tipo = "vazio";
          }
          if (conta !== 0) {
            Matriz[l][c].tipo = "adjacente";
          }
          Matriz[l][c].adjacents = conta;
        }
      }
    setMatriz(Matriz);
  };

  const handleClickLeft = (cell) => {
    let temp = matriz;
    l = cell.linha;
    c = cell.coluna;
    let i = flippedCount;
    console.log("Valor de entrada:", i);

    if (cell.tipo === "bomba") {
      // para se for bomba
      cell.flipped = true;
      for (let l = 0; l < levels[selectedLevel].rows; l++) {
        for (let c = 0; c < levels[selectedLevel].columns; c++) {
          if (temp[l][c].tipo === "bomba") {
            temp[l][c].flipped = true;
          }
        }
      }
      setGameStatus("lost");
    } else if (cell.tipo === "adjacente") {
      // para se for numero
      // mostramos o numero que está dentro da celula
      temp[l][c].flipped = true;
      i++;
      console.log(i);
      setMatriz(temp);
    } else {
      // para se for branco
      temp[l][c].flipped = true;
      i = vizinhos(l, c, temp, i);
      setMatriz(temp);
    }

    let temp2 = temp.flat();

    setCelulas(temp2);
    setFlippedCount(i);
    if (i === levels[selectedLevel].rows * levels[selectedLevel].columns - bombCount) {
      setGameStatus("won");
    }
  };

  const vizinhos = (l, c, temp, i) => {
    let directions = [
      [-1, 0],
      [-1, 1],
      [-1, -1],
      [1, 1],
      [1, 0],
      [1, -1],
      [0, 1],
      [0, -1],
    ];

    // cima, cima-direita, cima-esquerda, baixo-direita, baixo, baixo-esquerda, direita, esquerda

    if (temp[l][c].rightClickState !== "mine") {
      if (temp[l][c].tipo === "bomba" && !temp[l][c].flipped) {
        return i;
      }

      // mostramos o numero que está dentro da celula
      if (temp[l][c].tipo === "adjacente" && !temp[l][c].flipped) {
        temp[l][c].flipped = true;
        i++;
        console.log(i);
      } else {
        temp[l][c].flipped = true;
        i++;
        console.log(i);
        for (let j = 0; j < directions.length; j++) {
          let newL = l + directions[j][0];
          let newC = c + directions[j][1];
          if (
            newL >= 0 &&
            newL < levels[selectedLevel].rows &&
            newC >= 0 &&
            newC < levels[selectedLevel].columns &&
            !temp[newL][newC].flipped
          ) {
            i = vizinhos(newL, newC, temp, i);
          }
        }
      }
    }
    console.log("count:", i);
    return i;
  };

  const handleClickRight = (celula) => {
    l = celula.linha;
    c = celula.coluna;
    let temp = matriz;
    temp[l][c].rightClickState = celula.rightClickState;
    setMatriz(temp);
  };

  return selectedLevel === "0" ? (
    <LevelPage level={selectedLevel} selectLevel={handleLevelSelect} />
  ) : (
    <GamePage
      level={selectedLevel}
      selectLevel={setSelectedLevel}
      onGameStart={handleGameStart}
      bombCount={bombCount}
      celulas={celulas}
      handleClickLeft={handleClickLeft}
      handleClickRight={handleClickRight}
      setGameStatus={setGameStatus}
      gameStatus={gameStatus}
    />
  );
}

export default App;      
