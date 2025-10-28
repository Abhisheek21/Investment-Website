import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LoginPage.css';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (email && password) {
      try {
        const response = await fetch('http://localhost:5000/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (data.success) {
          alert('Signup successful! Redirecting to login.');
          navigate('/login');
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error('Signup error:', error);
        alert('An error occurred');
      }
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="auth-wrapper">
      <form className="form-card" onSubmit={handleSignup}>
        <h2 className="title">Signup</h2>
        <input
          type="email"
          placeholder="Create Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          required
        />
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
          required
        />
        <button type="submit" className="btn">Sign Up</button>
        <p className="switch-link">
          Already have an account?{' '}
          <Link to="/login" className="link-text">Log in</Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
