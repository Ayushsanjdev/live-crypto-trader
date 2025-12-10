import React, { useState } from 'react';
import { formatCurrency } from '../utils/formatters';

export const TradeForm = ({ coin, currentPrice, onTrade, balance }) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('buy');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');

    const qty = parseFloat(amount);
    const price = parseFloat(currentPrice);

    if (!currentPrice) {
      setError('Waiting for price data...');
      return;
    }

    if (!qty || qty <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    const total = qty * price;

    if (type === 'buy' && total > balance) {
      setError('Insufficient balance');
      return;
    }

    onTrade({
      coin,
      quantity: qty,
      price,
      type,
      timestamp: Date.now()
    });

    setAmount('');
    setError('');
  };

  const total = amount && currentPrice ? (parseFloat(amount) * parseFloat(currentPrice)).toFixed(2) : '0.00';

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Place Order</h3>
      <div>
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setType('buy')}
            className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
              type === 'buy' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setType('sell')}
            className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
              type === 'sell' 
                ? 'bg-red-500 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Sell
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Amount</label>
            <input
              type="number"
              step="0.00000001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
            />
          </div>

          <div className="flex justify-between text-sm text-gray-400">
            <span>Price:</span>
            <span className="text-white">{formatCurrency(currentPrice || 0)}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-400">
            <span>Total:</span>
            <span className="text-white">{formatCurrency(total)}</span>
          </div>

          {error && (
            <div className="text-red-400 text-sm">{error}</div>
          )}

          <button
            onClick={handleSubmit}
            disabled={!currentPrice}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              !currentPrice
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : type === 'buy'
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-red-500 hover:bg-red-600 text-white'
            }`}
          >
            {type === 'buy' ? 'Buy' : 'Sell'} {coin.toUpperCase().replace('USDT', '')}
          </button>
        </div>
      </div>
    </div>
  );
};