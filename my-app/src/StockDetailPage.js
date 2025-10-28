import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StockDetailPage.css';

const StockDetailPage = ({ stock }) => {
  const navigate = useNavigate(); // Hook for navigation
  
  // Static example stock if none passed via props
  stock = stock || {
    name: 'Apple Inc.',
    symbol: 'AAPL',
    price: 192.25,
    description: 'Apple Inc. designs, manufactures and markets smartphones, personal computers, and other devices.'
  };

  const ownedStocks = [
    { symbol: 'AAPL', quantity: 5, price: 1192.25 },
    { symbol: 'GOOGL', quantity: 2, price: 2845.32 },
    { symbol: 'TSLA', quantity: 1, price: 710.15 },
  ];

  const handlePayment = () => {
    // Redirect to the PaymentPage
    navigate('/payment');
  };

  return (
    <div className="stock-detail-container">
      <div className="stock-card">
        <h1>{stock.name} ({stock.symbol})</h1>
        <p>Price: ₹{stock.price}</p>
        <p>{stock.description}</p>
      </div>

      <div className="owned-stocks-card">
        <h2>Your Owned Stocks</h2>
        <table className="owned-stocks-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {ownedStocks.map((owned, index) => (
              <tr key={index}>
                <td>{owned.symbol}</td>
                <td>{owned.quantity}</td>
                <td>₹{owned.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="payment-section">
        <button className="payment-button" onClick={handlePayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default StockDetailPage;
