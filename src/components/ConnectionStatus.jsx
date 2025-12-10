import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ConnectionStatus = ({ connected, error }) => {
  if (connected) return null;
  
  return (
    <div className="bg-yellow-500 text-white px-4 py-2 text-sm flex items-center gap-2">
      <AlertCircle className="w-4 h-4" />
      {error || 'Connecting to market data...'}
    </div>
  );
};