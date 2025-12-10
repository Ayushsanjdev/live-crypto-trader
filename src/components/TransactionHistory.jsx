import React from 'react';
import { History } from 'lucide-react';
import { formatCurrency, formatTimestamp } from '../utils/formatters';

export const TransactionHistory = ({ transactions }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <History className="w-5 h-5" />
        Recent Transactions
      </h3>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="text-sm text-gray-500">No transactions yet</div>
        ) : (
          transactions.slice().reverse().map((tx, idx) => (
            <div key={idx} className="flex justify-between items-center p-3 bg-gray-700 rounded-lg text-sm">
              <div>
                <div className="font-semibold">
                  {tx.coin.toUpperCase().replace('USDT', '')}
                </div>
                <div className="text-gray-400 text-xs">
                  {formatTimestamp(tx.timestamp)}
                </div>
              </div>
              <div className="text-right">
                <div className={tx.type === 'buy' ? 'text-green-400' : 'text-red-400'}>
                  {tx.type.toUpperCase()} {tx.quantity.toFixed(8)}
                </div>
                <div className="text-gray-400">
                  @ {formatCurrency(tx.price)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};