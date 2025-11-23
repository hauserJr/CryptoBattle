import { useState, useEffect, useRef } from 'react';

const BINANCE_WS_URL = 'wss://stream.binance.com:9443/ws';

export const useBinanceStream = (symbol) => {
    const [price, setPrice] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const wsRef = useRef(null);

    useEffect(() => {
        if (!symbol) return;

        const streamName = `${symbol.toLowerCase()}@kline_1s`;
        const url = `${BINANCE_WS_URL}/${streamName}`;

        console.log(`Connecting to ${url}`);
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('Connected to Binance WS');
            setIsConnected(true);
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.e === 'kline') {
                const currentPrice = parseFloat(data.k.c);
                setPrice(currentPrice);
            }
        };

        ws.onclose = () => {
            console.log('Disconnected from Binance WS');
            setIsConnected(false);
        };

        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
        };

        return () => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.close();
            }
        };
    }, [symbol]);

    return { price, isConnected };
};
