import React, { useMemo } from 'react';
import { Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { INITIAL_BALANCE } from '../utils/constants';

export const Portfolio = ({ holdings, prices, balance }) => {
  const totalValue = useMemo(() => {
    const holdingsValue = Object.entries(holdings).reduce((sum, [coin, qty]) => {
      const price = prices[coin]?.price || 0;
      return sum + (qty * parseFloat(price));
    }, 0);
    return balance + holdingsValue;
  }, [holdings, prices, balance]);

  const pnl = totalValue - INITIAL_BALANCE;
  const pnlPercent = ((pnl / INITIAL_BALANCE) * 100).toFixed(2);

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Wallet className="w-5 h-5" />
        Portfolio
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-400">Cash Balance</span>
          <span className="font-semibold text-green-400">{formatCurrency(balance)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Total Value</span>
          <span className="font-semibold text-blue-400">{formatCurrency(totalValue)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">P&L</span>
          <span className={`font-semibold ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {pnl >= 0 ? '+' : ''}{formatCurrency(pnl)} ({pnlPercent}%)
          </span>
        </div>
        <div className="border-t border-gray-700 pt-3 mt-3">
          <div className="text-sm text-gray-400 mb-2">Holdings</div>
          {Object.entries(holdings).map(([coin, qty]) => {
            if (qty === 0) return null;
            const price = prices[coin]?.price || 0;
            const value = qty * parseFloat(price);
            return (
              <div key={coin} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{coin.toUpperCase().replace('USDT', '')}</span>
                <div className="text-right">
                  <div className="text-white">{qty.toFixed(8)}</div>
                  <div className="text-gray-400">{formatCurrency(value)}</div>
                </div>
              </div>
            );
          })}
          {Object.values(holdings).every(qty => qty === 0) && (
            <div className="text-sm text-gray-500">No holdings yet</div>
          )}
        </div>
      </div>
    </div>
  );
};