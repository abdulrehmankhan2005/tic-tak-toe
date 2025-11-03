import React, { useState } from "react";
import Square from "./Square";

const Game = () => {
  const [num, setNum] = useState(Array(9).fill(null));
  const [cond, setCond] = useState(true);

  const checkWinner = () => {
    const winner = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of winner) {
      if (num[a] && num[a] === num[b] && num[a] === num[c]) {
        return num[a];
      }
    }
    return null;
  };

  const result = checkWinner();

  const handleClick = (index) => {
    if (num[index] !== null || result) return;

    const newBoard = [...num];
    newBoard[index] = cond ? "X" : "O";
    setNum(newBoard);
    setCond(!cond);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-4">Tic Tac Toe </h1>
      {result ? (
        <h2 className="text-2xl font-semibold text-green-600 mb-6">
          Winner: {result}
        </h2>
      ) : (
        <h3 className="text-xl font-medium text-gray-700 mb-4">
          Turn: {cond ? " X" : " O"}
        </h3>
      )}

      <div className="grid grid-cols-3 gap-2">
        {num.map((val, index) => (
          <Square key={index} value={val} onClick={() => handleClick(index)} />
        ))}
      </div>

      <button
        onClick={() => {
          setNum(Array(9).fill(null));
          setCond(true);
        }}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Restart
      </button>
    </div>
  );
};

export default Game;
