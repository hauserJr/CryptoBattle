import React, { useState, useEffect, useRef } from 'react';
import { useBinanceStream } from '../hooks/useBinanceStream';
import { calculateScore, formatScore } from '../utils/gameLogic';
import { ArrowUp, ArrowDown, Sword } from 'lucide-react';
import { motion } from 'framer-motion';
import classNames from 'classnames';

const CryptoCard = ({ symbol, isPlaying, onScoreUpdate }) => {
    const { price, isConnected } = useBinanceStream(symbol);
    const [startPrice, setStartPrice] = useState(null);
    const [score, setScore] = useState(0);
    const prevPriceRef = useRef(null);

    // Reset or Start Game
    useEffect(() => {
        if (isPlaying) {
            if (price && !startPrice) {
                setStartPrice(price);
            }
        } else {
            setStartPrice(null);
            setScore(0);
        }
    }, [isPlaying, price]);

    // Calculate Score
    useEffect(() => {
        if (isPlaying && startPrice && price) {
            const newScore = calculateScore(startPrice, price, 1); // Multiplier 1 for now
            setScore(newScore);
            if (onScoreUpdate) onScoreUpdate(newScore);
        }
    }, [price, isPlaying, startPrice]);

    // Price direction for visual effect
    const isUp = price > prevPriceRef.current;
    prevPriceRef.current = price;

    return (
        <div className={classNames("crypto-card", { "active": isPlaying })}>
            <div className="header">
                <h2>{symbol}</h2>
                <div className={classNames("status-dot", { "connected": isConnected })}></div>
            </div>

            <div className="price-display">
                <span className="label">Price</span>
                <div className={classNames("value", { "up": isUp, "down": !isUp })}>
                    {price ? price.toFixed(2) : 'Loading...'}
                </div>
            </div>

            <div className="attack-power">
                <div className="icon-wrapper">
                    <Sword size={32} className={classNames({ "shaking": isPlaying })} />
                </div>
                <div className="score-container">
                    <span className="label">Attack Power</span>
                    <motion.div
                        className="score-value"
                        key={score}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        {formatScore(score)}
                    </motion.div>
                </div>
            </div>

            {startPrice && (
                <div className="stats">
                    <small>Start: {startPrice.toFixed(2)}</small>
                    <small>Change: {((price - startPrice) / startPrice * 100).toFixed(4)}%</small>
                </div>
            )}
        </div>
    );
};

export default CryptoCard;
