import React, { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin() {
    if (email === 'admin@prestigetrust.com' && password === 'prestige123') {
      onLogin();
    } else {
      setError('Invalid email or password. Please try again!');
    }
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '45px 40px',
        borderRadius: '24px',
        boxShadow: '0 30px 80px rgba(0,0,0,0.3)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
          width: '70px',
          height: '70px',
          borderRadius: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 auto 16px',
        }}>
          <span style={{color: 'white', fontSize: '30px'}}>🏦</span>
        </div>

        <h1 style={{fontSize: '24px', color: '#1a3c5e', fontWeight: '800', marginBottom: '4px'}}>
          PRESTIGE TRUST
        </h1>
        <p style={{color: '#aaa', fontSize: '12px', letterSpacing: '2px', marginBottom: '32px'}}>
          SECURE. SIMPLE. SMART.
        </p>

        <input
          type="text"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '14px',
            border: '2px solid #f0f0f0',
            borderRadius: '12px',
            fontSize: '15px',
            marginBottom: '16px',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '14px',
            border: '2px solid #f0f0f0',
            borderRadius: '12px',
            fontSize: '15px',
            marginBottom: '16px',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />

        {error && (
          <p style={{color: '#e74c3c', fontSize: '13px', marginBottom: '16px'}}>
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            letterSpacing: '1px'
          }}
        >
          SIGN IN
        </button>

      </div>
    </div>
  );
}

export default Login;