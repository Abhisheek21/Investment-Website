import React, { useState } from 'react';
import { Modal, Box, Button } from '@mui/material';
import {
  Line
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', type: 'Blue-chip', price: 174.33 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', type: 'Growth', price: 126.98 },
  { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', type: 'Dividend', price: 310.23 },
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', type: 'Growth', price: 219.64 },
  { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', type: 'Dividend', price: 164.44 },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Finance', type: 'Blue-chip', price: 138.67 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer Discretionary', type: 'Growth', price: 132.24 },
  { symbol: 'KO', name: 'Coca-Cola Co.', sector: 'Consumer Staples', type: 'Dividend', price: 62.85 },
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', sector: 'Energy', type: 'Value', price: 112.91 },
  { symbol: 'NKE', name: 'Nike Inc.', sector: 'Consumer Discretionary', type: 'Growth', price: 101.44 },
];

const generateMockData = (basePrice) => {
  return Array.from({ length: 7 }, (_, i) => {
    const change = (Math.random() - 0.5) * 10; // random fluctuation
    return +(basePrice + change).toFixed(2);
  });
};

const StockList = () => {
  const [open, setOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [graphData, setGraphData] = useState(null);

  const handleAnalyzeClick = (stock) => {
    setSelectedStock(stock);

    // Generate graph data
    const prices = generateMockData(stock.price);
    setGraphData({
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: `${stock.symbol} Price Trend`,
          data: prices,
          borderColor: '#007BFF',
          backgroundColor: 'rgba(0,123,255,0.2)',
          tension: 0.3,
        }
      ]
    });

    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedStock(null);
    setGraphData(null);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Stock Listings</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={thStyle}>Symbol</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Sector</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Price (₹)</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => (
            <tr key={stock.symbol}>
              <td style={tdStyle}>{stock.symbol}</td>
              <td style={tdStyle}>{stock.name}</td>
              <td style={tdStyle}>{stock.sector}</td>
              <td style={tdStyle}>{stock.type}</td>
              <td style={tdStyle}>{stock.price.toFixed(2)}</td>
              <td style={tdStyle}>
                <button
                  style={buttonStyle}
                  onClick={() => handleAnalyzeClick(stock)}
                >
                  Analyze
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for Stock Analysis */}
      {selectedStock && (
        <Modal open={open} onClose={handleClose}>
          <Box style={modalStyle}>
            <h2>Analysis: {selectedStock.name}</h2>
            <p><strong>Sector:</strong> {selectedStock.sector}</p>
            <p><strong>Type:</strong> {selectedStock.type}</p>
            <p><strong>Current Price:</strong> ₹{selectedStock.price.toFixed(2)}</p>
            <div style={{ marginTop: '20px' }}>
              {graphData && (
                <Line
                  data={graphData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        display: true,
                        position: 'top',
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: false,
                      },
                    },
                  }}
                />
              )}
            </div>
            <Button onClick={handleClose} style={{ ...buttonStyle, marginTop: '20px' }}>Close</Button>
          </Box>
        </Modal>
      )}
    </div>
  );
};

const thStyle = {
  border: '1px solid #ddd',
  padding: '12px',
  textAlign: 'left',
  fontWeight: 'bold'
};

const tdStyle = {
  border: '1px solid #ddd',
  padding: '12px'
};

const buttonStyle = {
  padding: '8px 16px',
  backgroundColor: '#007BFF',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px',
};

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '10px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
  width: '80%',
  maxWidth: '600px',
  maxHeight: '90vh',
  overflowY: 'auto',
};

export default StockList;
