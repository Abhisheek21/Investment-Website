// src/OwnedStocksPage.js
import React from 'react';

const OwnedStocksPage = () => {
  const ownedStocks = [
    { symbol: 'AAPL', quantity: 5, price: 192.25 },
    { symbol: 'GOOGL', quantity: 2, price: 2845.32 },
    { symbol: 'TSLA', quantity: 1, price: 710.15 },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Owned Stocks</h2>
      <table className="w-full text-left table-auto">
        <thead>
          <tr>
            <th className="border-b p-2">Symbol</th>
            <th className="border-b p-2">Quantity</th>
            <th className="border-b p-2">Price</th>
          </tr>
        </thead>
        <tbody>
          {ownedStocks.map((stock, index) => (
            <tr key={index}>
              <td className="p-2">{stock.symbol}</td>
              <td className="p-2">{stock.quantity}</td>
              <td className="p-2">${stock.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OwnedStocksPage;
