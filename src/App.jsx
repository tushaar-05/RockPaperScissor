import React, { useState } from "react";
import "./app.css"

const choices = ["🪨", "📄", "✂️"];

const getResult = (player, computer) => {
  if (player === computer) return "Draw";

  if (
    (player === "🪨" && computer === "✂️") ||
    (player === "📄" && computer === "🪨") ||
    (player === "✂️" && computer === "📄")
  ) {
    return "Win";
  }

  return "Lose";
};

const App = () => {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const [score, setScore] = useState({ win: 0, lose: 0, draw: 0 });
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);

  const [history, setHistory] = useState([]);

  const playGame = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    const gameResult = getResult(choice, compChoice);

    setPlayerChoice(choice);
    setComputerChoice(compChoice);
    setResult(gameResult);

    setRounds((x) => x + 1);

    setScore((x) => ({
      ...x,
      [gameResult.toLowerCase()]: x[gameResult.toLowerCase()] + 1,
    }));

    if (gameResult === "Win") {
      setStreak((x) => x + 1);
    } else {
      setStreak(0);
    }

    setHistory((prev) => [
      {
        player: choice,
        computer: compChoice,
        result: gameResult,
      },
      ...prev,
    ]);
  };

  const resetGame = () => {
    setPlayerChoice("");
    setComputerChoice("");
    setResult("");
    setScore({ win: 0, lose: 0, draw: 0 });
    setRounds(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div className="box">
      <h1>Rock Paper Scissors </h1>

      <div>
        {choices.map((choice) => (
          <button key={choice} onClick={() => playGame(choice)}>
            {choice}
          </button>
        ))}
      </div>

      <div>
        <p>You: {playerChoice}</p>
        <p>Computer: {computerChoice}</p>
        <h2>{result}</h2>
      </div>

      <div>
        <p>Wins: {score.win}</p>
        <p>Losses: {score.lose}</p>
        <p>Draws: {score.draw}</p>
        <p>Rounds: {rounds}</p>
        <p>Streak: {streak}</p>
      </div>

      <button onClick={resetGame}>Reset Game</button>

      <div>
        <h3>History</h3>
        {history.length === 0 ? <p>No game</p> : null}
        {history.map((item, id) => (
          <div className="result" key={id}>
            {item.player} vs {item.computer} = {item.result}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;