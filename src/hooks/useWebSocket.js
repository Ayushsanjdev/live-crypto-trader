import { useState, useEffect } from 'react';
import { WS_URL } from '../utils/constants';

export const useWebSocket = (symbols) => {
  const [prices, setPrices] = useState({});
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (symbols.length === 0) return;

    let websocket = null;
    let reconnectTimeout = null;

    const connect = () => {
      try {
        const streams = symbols.map(s => `${s}@ticker`).join('/');
        websocket = new WebSocket(`${WS_URL}/${streams}`);

        websocket.onopen = () => {
          setConnected(true);
          setError(null);
        };

        websocket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.e === '24hrTicker') {
              setPrices(prev => ({
                ...prev,
                [data.s.toLowerCase()]: {
                  symbol: data.s,
                  price: data.c,
                  change: data.P,
                  high: data.h,
                  low: data.l,
                  volume: data.v
                }
              }));
            }
          } catch (err) {
            console.error('Error parsing message:', err);
          }
        };

        websocket.onerror = (err) => {
          console.error('WebSocket error:', err);
          setError('Connection error');
          setConnected(false);
        };

        websocket.onclose = () => {
          setConnected(false);
          reconnectTimeout = setTimeout(connect, 5000);
        };
      } catch (err) {
        console.error('Error creating WebSocket:', err);
        setError('Failed to connect');
        reconnectTimeout = setTimeout(connect, 5000);
      }
    };

    connect();

    return () => {
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      if (websocket && websocket.readyState === WebSocket.OPEN) {
        websocket.close();
      }
    };
  }, [symbols.join(',')]);

  return { prices, connected, error };
};