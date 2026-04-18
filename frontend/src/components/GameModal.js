import { useState } from "react";

function GameModal({ open, onClose }) {

  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );

  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [showPlayAgain, setShowPlayAgain] = useState(false);

  if (!open) return null;

  function checkGuess() {

    const userGuess = Number(guess);

    if (!userGuess) {
      setMessage("Please enter a valid number.");
      return;
    }

    if (userGuess > randomNumber) {
      setMessage("Wrong! Try LOWER.");
    } else if (userGuess < randomNumber) {
      setMessage("Wrong! Try HIGHER.");
    } else {
      setMessage("🎉 Congratulations! You guessed it right!");
      setShowPlayAgain(true);
    }

    setGuess("");
  }

  function resetGame() {

    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setMessage("");
    setGuess("");
    setShowPlayAgain(false);

  }

  return (
    <div className="modal">

      <div className="modal-content">

        <span className="close" onClick={onClose}>
          &times;
        </span>

        <div className="game-container">

          <h1>Guess the Number</h1>
          <p> Picked a number between 1 and 100</p>

          <input
            type="number"
            placeholder="Enter your guess"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />

          <br />

          <button onClick={checkGuess}>
            Guess
          </button>

          <div className="message">
            {message}
          </div>

          {showPlayAgain && (
            <button className="play-again" onClick={resetGame}>
              Play Again
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default GameModal;