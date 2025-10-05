import React, { useState } from 'react';
import './LudoBoard.css';

const LudoBoard = () => {
  const [isLiked, setIsLiked] = useState(false);
  const [moves, setMoves] = useState({ blue: 0, red: 0, green: 0, yellow: 0 });
  const WIN_MOVES = 10;

  const handleHeartClick = () => setIsLiked(!isLiked);

  const handleMove = (color) => {
    if (moves[color] < WIN_MOVES) {
      setMoves({ ...moves, [color]: moves[color] + 1 });
    }
  };

  const handleReset = () => setMoves({ blue: 0, red: 0, green: 0, yellow: 0 });

  const handleDiceRoll = () => {
    const colorOptions = ['blue', 'red', 'green', 'yellow'];
    const randomColor = colorOptions[Math.floor(Math.random() * 4)];
    handleMove(randomColor);
  };

  const colors = [
    { name: 'blue', emoji: '🔵', bg: 'bg-primary', text: 'text-white' },
    { name: 'red', emoji: '🔴', bg: 'bg-danger', text: 'text-white' },
    { name: 'green', emoji: '🟢', bg: 'bg-success', text: 'text-white' },
    { name: 'yellow', emoji: '🟡', bg: 'bg-warning', text: 'text-dark' },
  ];

  const winner = Object.keys(moves).find((c) => moves[c] >= WIN_MOVES);

  return (
    <div className="container d-flex flex-column align-items-center mt-5">
      <h1 className="mb-4">
        Welcome to LudoBoard{' '}
        <span
          onClick={handleHeartClick}
          className="heart"
          style={{ color: 'red' }}
        >
          {isLiked ? (
            <i className="fa-solid fa-heart"></i>
          ) : (
            <i className="fa-regular fa-heart"></i>
          )}
        </span>
      </h1>

      <div className="d-flex flex-wrap justify-content-center gap-3 mb-3">
        {colors.map((c) => (
          <div
            key={c.name}
            className={`card ${c.bg} ${c.text} p-3 rounded shadow-sm ludo-card`}
            style={{ width: '180px' }}
          >
            <h5 className="text-center mb-2">
              {c.emoji} {c.name.charAt(0).toUpperCase() + c.name.slice(1)}
            </h5>
            <h6 className="text-center mb-2">{moves[c.name]} Moves</h6>
            <div className="progress mb-2" style={{ height: '10px', borderRadius: '10px' }}>
              <div
                className={`progress-bar ${c.text}`}
                role="progressbar"
                style={{ width: `${(moves[c.name] / WIN_MOVES) * 100}%` }}
              ></div>
            </div>
            <button
              className={`btn btn-light btn-sm w-100`}
              onClick={() => handleMove(c.name)}
              disabled={moves[c.name] >= WIN_MOVES}
            >
              +1
            </button>
          </div>
        ))}
      </div>

      <button className="btn btn-warning mb-2" onClick={handleDiceRoll}>
        Roll Dice 🎲
      </button>
      <button className="btn btn-secondary mb-3" onClick={handleReset}>
        Reset Board
      </button>

      {winner && (
        <h3 className="text-success mt-3">
          🏆 {winner.toUpperCase()} Wins!
        </h3>
      )}
    </div>
  );
};

export default LudoBoard;
