import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
      try {
        const response = await fetch('http://localhost:5000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (data.success) {
          alert('Login successful!');
          navigate('/stock/AAPL');
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error('Login error:', error);
        alert('Login failed');
      }
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="auth-wrapper">
      <form className="form-card" onSubmit={handleLogin}>
        <h2 className="title">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
          required
        />
        <button type="submit" className="btn">Log In</button>
        <p className="switch-link">
          Don't have an account?{' '}
          <Link to="/signup" className="link-text">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
