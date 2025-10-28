import React, { useState } from 'react';

const PaymentPage = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cardNumber || !expirationDate || !cvv || !name) {
      setError('All fields are required.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, cardNumber, expirationDate, cvv }),
      });

      const data = await response.json();
      if (data.success) {
        alert('Payment Successful!');
        setCardNumber('');
        setExpirationDate('');
        setCvv('');
        setName('');
        setError('');
      } else {
        setError(data.message || 'Payment failed');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Server error');
    }
  };

  return (
    <div className="auth-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="title">Payment</h2>
        <input
          type="text"
          placeholder="Name on Card"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Expiration Date (MM/YY)"
          value={expirationDate}
          onChange={(e) => setExpirationDate(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="CVV"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
          className="input"
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="btn">Pay Now</button>
      </form>
    </div>
  );
};

export default PaymentPage;
