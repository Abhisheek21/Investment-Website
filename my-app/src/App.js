import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import HomePage from './HomePage';
import AuthPage from './AuthPage';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';
import StockList from './StockList';
import TotalInvestmentPage from './TotalInvestmentPage';
import StockDetailPage from './StockDetailPage';
import PaymentPage from './PaymentPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/stocks" element={<StockList />} /> {/* Stock list page */}
        <Route path="/total-investment" element={<TotalInvestmentPage />} /> {/* Total investment page */}
        <Route path="/stock/:symbol" element={<StockDetailPage />} />
        <Route path="/payment" element={<PaymentPage />} />
      </Routes>
    </Router>
  );
};

export default App;
