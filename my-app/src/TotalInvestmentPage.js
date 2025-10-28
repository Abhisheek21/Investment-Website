import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import './TotalInvestmentPage.css'; // Import your CSS file

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const TotalInvestmentPage = () => {
  const investments = [
    { stock: 'AAPL', amount: 2000 },
    { stock: 'GOOGL', amount: 1500 },
    { stock: 'MSFT', amount: 1800 },
    { stock: 'TSLA', amount: 1000 },
    { stock: 'AMZN', amount: 1200 }
  ];

  const data = {
    labels: investments.map(i => i.stock),
    datasets: [
      {
        label: 'Investment (₹)',
        data: investments.map(i => i.amount),
        backgroundColor: 'rgba(63, 81, 181, 0.7)',
        borderColor: 'rgba(63, 81, 181, 1)',
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Total Investment per Stock' }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (val) => `₹${val}`
        }
      }
    }
  };

  return (
    <div className="page-wrapper">
      <h3 className="page-title">Investment Overview</h3>
      <div className="chart-container">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default TotalInvestmentPage;
