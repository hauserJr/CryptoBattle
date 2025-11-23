import React, { useState, useEffect } from 'react';
import CryptoCard from './components/CryptoCard';
import { Timer, Play, RotateCcw } from 'lucide-react';
import './index.css';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [winner, setWinner] = useState(null);

  const [btcScore, setBtcScore] = useState(0);
  const [ethScore, setEthScore] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
      determineWinner();
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setIsPlaying(true);
    setTimeLeft(30);
    setWinner(null);
    setBtcScore(0);
    setEthScore(0);
  };

  const determineWinner = () => {
    if (btcScore > ethScore) setWinner('BTC Wins!');
    else if (ethScore > btcScore) setWinner('ETH Wins!');
    else setWinner('Draw!');
  };

  return (
    <div className="app-container">
      <header className="game-header">
        <h1>Crypto Battle</h1>
        <div className="timer-display">
          <Timer size={24} />
          <span>{timeLeft}s</span>
        </div>
      </header>

      <div className="battle-arena">
        <div className="side left">
          <CryptoCard
            symbol="BTCUSDT"
            isPlaying={isPlaying}
            onScoreUpdate={setBtcScore}
          />
        </div>

        <div className="vs-divider">
          <span>VS</span>
        </div>

        <div className="side right">
          <CryptoCard
            symbol="ETHUSDT"
            isPlaying={isPlaying}
            onScoreUpdate={setEthScore}
          />
        </div>
      </div>

      <div className="controls">
        {!isPlaying && timeLeft === 30 && (
          <button className="btn-start" onClick={startGame}>
            <Play size={20} /> Start Battle
          </button>
        )}
        {!isPlaying && timeLeft === 0 && (
          <div className="result-overlay">
            <h2 className="winner-text">{winner}</h2>
            <div className="final-scores">
              <div className="score-item btc">
                <span>BTC</span>
                <span className="score">{btcScore.toFixed(4)}</span>
              </div>
              <div className="vs-small">VS</div>
              <div className="score-item eth">
                <span>ETH</span>
                <span className="score">{ethScore.toFixed(4)}</span>
              </div>
            </div>
            <button className="btn-restart" onClick={startGame}>
              <RotateCcw size={20} /> Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
