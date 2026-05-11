"use client";
import { useEffect, useState } from "react";
import Square from "../components/Square";

type Player = "x" | "o" | "draw" | null;

function calculateWinner(squares: Player[]) {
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
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<"x" | "o">(
    Math.random() > 0.5 ? "x" : "o",
  );
  const [winner, setWinner] = useState<"x" | "o" | null>(null);

  useEffect(() => {
    const w = calculateWinner(squares);
    if (w) {
      setWinner(w);
    } else if (squares.every((s) => s !== null)) {
      // If there is no winner and NO squares are null, it's a draw
      setWinner("draw");
    }
  }, [squares]); // Added dependency array to prevent infinite re-renders

  useEffect(() => {
    if (winner) {
      setTimeout(() => {
        reset();
      }, 2000);
    }
  });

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

  return (
    <div className="">
      <p className="font-semibold">
        Current Player:{currentPlayer.toUpperCase()}
      </p>
      <p className="font-bold text-2xl">
        {winner && winner !== "draw" && (
          <p>Congratuations {winner.toUpperCase()}</p>
        )}
      </p>
      <p className="font-bold text-2xl">
        {winner && winner === "draw" && <p>Congratuations It's a Draw</p>}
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
