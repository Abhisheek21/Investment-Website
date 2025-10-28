import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Navbar */}
      <AppBar position="static" className="navbar">
        <Toolbar className="navbar-toolbar">
          <Typography variant="h6" className="navbar-title">
            Investify
          </Typography>
          <Box className="navbar-buttons">
            <Button variant="outlined" color="inherit" onClick={() => navigate('/login')} className="nav-button">
              Login
            </Button>
            <Button variant="outlined" color="inherit" onClick={() => navigate('/signup')} className="nav-button">
              Signup
            </Button>
            <Button variant="outlined" color="inherit" onClick={() => navigate('/total-investment')} className="nav-button">
              Total Investment
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main content */}
      <div className="home-container">
        <div className="home-box">
          <Typography variant="h5" gutterBottom>
            Welcome to Investment Website
          </Typography>
          <Button variant="contained" color="primary" fullWidth onClick={() => navigate('/auth')}>
            Browse Stocks
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <Typography variant="body2">
          © {new Date().getFullYear()} Investify. All rights reserved.
        </Typography>
      </footer>
    </div>
  );
};

export default HomePage;
