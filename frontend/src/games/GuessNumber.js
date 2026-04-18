import { useState } from "react";

function GuessNumber() {

  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );

  const [message, setMessage] = useState("");
  const [guess, setGuess] = useState("");
  const [gameWon, setGameWon] = useState(false);

  function checkGuess() {

    const userGuess = Number(guess);

    if (!userGuess) {
      setMessage("Please enter a valid number.");
      return;
    }

    if (userGuess > randomNumber) {
      setMessage("Wrong! Try LOWER.");
    } 
    else if (userGuess < randomNumber) {
      setMessage("Wrong! Try HIGHER.");
    } 
    else {
      setMessage("🎉 Congratulations! You guessed it right!");
      setGameWon(true);
    }

    setGuess("");
  }

  function resetGame() {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setMessage("");
    setGameWon(false);
  }

  return (
    <div className="game-container">

      <h1>Guess the Number</h1>
      <p>I picked a number between 1 and 100</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />

      <button onClick={checkGuess}>Guess</button>

      <div className="message">{message}</div>

      {gameWon && (
        <button onClick={resetGame}>Play Again</button>
      )}

    </div>
  );
}

export default GuessNumber;