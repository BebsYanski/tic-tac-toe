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

  return (
    <div>
      <p>Current Player:{currentPlayer}</p>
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
  );
}
