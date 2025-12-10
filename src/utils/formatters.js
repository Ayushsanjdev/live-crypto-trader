export const formatPrice = (price) => parseFloat(price).toFixed(2);

export const formatCurrency = (amount) => `$${parseFloat(amount).toFixed(2)}`;

export const formatTimestamp = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};

export const formatCoinSymbol = (coin) => {
  return coin.toUpperCase().replace('USDT', '');
};