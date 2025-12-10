import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const PriceCard = ({ coin, price, onClick, isActive }) => {
  const change = parseFloat(price?.change || 0);
  const isPositive = change >= 0;

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg cursor-pointer transition-all ${
        isActive 
          ? 'bg-blue-500 text-white shadow-lg scale-105' 
          : 'bg-gray-800 hover:bg-gray-700'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="font-semibold text-sm uppercase">{coin.replace('usdt', '')}</span>
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-400" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-400" />
        )}
      </div>
      <div className="text-xl font-bold mb-1">
        {price ? formatCurrency(price.price) : '...'}
      </div>
      <div className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {isPositive ? '+' : ''}{change.toFixed(2)}%
      </div>
    </div>
  );
};