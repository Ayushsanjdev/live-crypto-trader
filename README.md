## Crypto Trader mini app

##### Used: React, vite, Tailwindcss, chartjs and websocker of binance for live price updates.

*Run: Npm i && npm run dev and go to the localhost as shown.*

###### Core features:
- Real-time WebSocket Connection - Connects to Binance WS API for live price updates
- Responsive Dashboard - Works on mobile and desktop with clean UI
- Buy/Sell Interface - Full validation and instant feedback
- Transaction History - Stored in localStorage with timestamps
- Portfolio Tracking - Shows cash balance, holdings, and total value
- Multiple Coins - BTC, ETH, BNB, SOL, ADA with live prices

###### Optional features:
- Interactive Price Charts - Real-time chart using Recharts library showing last 20 price points
- Prce Notifications - Alerts when any coin moves ±2% with auto-dismiss notifications

###### Features Breakdown:
- Live price updates with 24h change percentage
- Click coins to select and view detailed charts
- Real-time chart with 20 data points
- Buy/Sell with balance validation
- Holdings display with current values
- Transaction history with timestamps
- Price movement notifications
- All data persists in browser localStorage
