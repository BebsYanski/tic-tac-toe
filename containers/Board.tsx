"use client";
import { useState } from "react";
import Square from "../components/Square";

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<"x" | "o">(
    Math.random() > 0.5 ? "x" : "o",
  );
  const [winner, setWinner] = useState<"x" | "o" | null>(null);

  //   function setSquareValue(index: number) {
  //     if (squares[index] || winner) {
  //       return;
  //     }
  //     const newSquares = [...squares];
  //     newSquares[index] = currentPlayer;
  //     setSquares(newSquares);
  //     setCurrentPlayer(currentPlayer === "x" ? "o" : "x");
  //   }

  function setSquareValue(index: number) {
    const newData = squares.map((value, i) => {
      if (i === index) {
        return currentPlayer;
      }
      return value;
    });
    setSquares(newData);
    setCurrentPlayer(currentPlayer === "x" ? "o" : "x");
  }

  function reset() {
    setSquares(Array(9).fill(null));
    setWinner(null);
    setCurrentPlayer(Math.random() > 0.5 ? "x" : "o");
  }

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [2, 4, 6],
      [0, 4, 8],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  }

  return (
    <div className="">
      <p className="font-semibold">
        Current Player:{currentPlayer.toUpperCase()}
      </p>
      <div className="grid">
        {Array(9)
          .fill(null)
          .map((_, index) => (
            <Square
              key={index}
              onClick={() => setSquareValue(index)}
              value={squares[index]}
            />
          ))}
      </div>
      <button className="reset" onClick={() => reset()}>
        RESET
      </button>
    </div>
  );
}
