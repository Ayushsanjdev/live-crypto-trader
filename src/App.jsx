/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { ConnectionStatus } from './components/ConnectionStatus';
import { PriceCard } from './components/PriceCard';
import { Chart } from './components/Chart';
import { TradeForm } from './components/TradeForm';
import { Portfolio } from './components/Portfolio';
import { TransactionHistory } from './components/TransactionHistory';
import { Notification } from './components/Notification';
import { useWebSocket } from './hooks/useWebSocket';
import { useLocalStorage } from './hooks/useLocalStorage';
import { COINS, INITIAL_BALANCE, PRICE_CHANGE_THRESHOLD } from './utils/constants';
import { formatCurrency } from './utils/formatters';
import './App.css';

function App() {
  const [selectedCoin, setSelectedCoin] = useState('btcusdt');
  const [balance, setBalance] = useLocalStorage('balance', INITIAL_BALANCE);
  const [holdings, setHoldings] = useLocalStorage('holdings', 
    COINS.reduce((acc, coin) => ({ ...acc, [coin]: 0 }), {})
  );
  const [transactions, setTransactions] = useLocalStorage('transactions', []);
  const [priceHistory, setPriceHistory] = useState([]);
  const [notification, setNotification] = useState(null);
  const [lastPrices, setLastPrices] = useState({});
  const [showMenu, setShowMenu] = useState(false);

  const { prices, connected, error } = useWebSocket(COINS);

  useEffect(() => {
    if (prices[selectedCoin]) {
      const price = parseFloat(prices[selectedCoin].price);
      const time = new Date().toLocaleTimeString();
      
      setPriceHistory(prev => {
        const newHistory = [...prev, { price, time }];
        return newHistory.slice(-20);
      });
    }
  }, [prices[selectedCoin]?.price, selectedCoin]);

  useEffect(() => {
    Object.keys(prices).forEach(coin => {
      const currentPrice = parseFloat(prices[coin].price);
      const lastPrice = lastPrices[coin];
      
      if (lastPrice) {
        const change = ((currentPrice - lastPrice) / lastPrice) * 100;
        if (Math.abs(change) >= PRICE_CHANGE_THRESHOLD) {
          setNotification({
            message: `${coin.toUpperCase().replace('USDT', '')} ${change > 0 ? 'up' : 'down'} ${Math.abs(change).toFixed(2)}%`,
            type: 'warning'
          });
        }
      }
      
      setLastPrices(prev => ({ ...prev, [coin]: currentPrice }));
    });
  }, [prices]);

  const handleTrade = useCallback((trade) => {
    const { coin, quantity, price, type } = trade;
    const total = quantity * price;

    if (type === 'buy') {
      if (total > balance) return;
      setBalance(prev => prev - total);
      setHoldings(prev => ({ ...prev, [coin]: (prev[coin] || 0) + quantity }));
    } else {
      const currentHolding = holdings[coin] || 0;
      if (quantity > currentHolding) return;
      setBalance(prev => prev + total);
      setHoldings(prev => ({ ...prev, [coin]: prev[coin] - quantity }));
    }

    setTransactions(prev => [...prev, trade]);
    setNotification({
      message: `${type === 'buy' ? 'Bought' : 'Sold'} ${quantity} ${coin.toUpperCase().replace('USDT', '')}`,
      type: 'success'
    });
  }, [balance, holdings, setBalance, setHoldings, setTransactions]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Crypto Trader</h1>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden p-2 hover:bg-gray-700 rounded-lg"
          >
            {showMenu ? <X /> : <Menu />}
          </button>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-sm">
              <span className="text-gray-400">Balance: </span>
              <span className="font-semibold text-green-400">{formatCurrency(balance)}</span>
            </div>
          </div>
        </div>
      </header>

      <ConnectionStatus connected={connected} error={error} />

      <main className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {COINS.map(coin => (
            <PriceCard
              key={coin}
              coin={coin}
              price={prices[coin]}
              onClick={() => setSelectedCoin(coin)}
              isActive={selectedCoin === coin}
            />
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="md:col-span-2">
            <Chart data={priceHistory} symbol={selectedCoin} />
          </div>
          <TradeForm
            coin={selectedCoin}
            currentPrice={prices[selectedCoin]?.price}
            onTrade={handleTrade}
            balance={balance}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Portfolio holdings={holdings} prices={prices} balance={balance} />
          <TransactionHistory transactions={transactions} />
        </div>
      </main>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {showMenu && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setShowMenu(false)}>
          <div className="bg-gray-800 w-64 h-full p-4" onClick={e => e.stopPropagation()}>
            <div className="text-sm mb-4">
              <span className="text-gray-400">Balance: </span>
              <span className="font-semibold text-green-400">{formatCurrency(balance)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;