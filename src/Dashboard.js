import React, { useState, useEffect } from 'react';
import SendMoney from './SendMoney';

function Dashboard({ onLogout }) {
  const [balance, setBalance] = useState(12450.00);
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState('dashboard');

  useEffect(() => {
    const savedBalance = localStorage.getItem('balance');
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    } else {
      localStorage.setItem('balance', 12450.00);
    }
    const savedTransactions = JSON.parse(localStorage.getItem('transactions')) || [];
    setTransactions(savedTransactions);
  }, []);

  if (page === 'send') {
    return <SendMoney onBack={() => {
      setPage('dashboard');
      const savedBalance = localStorage.getItem('balance');
      if (savedBalance) setBalance(parseFloat(savedBalance));
      const savedTransactions = JSON.parse(localStorage.getItem('transactions')) || [];
      setTransactions(savedTransactions);
    }} />;
  }
  return (
    <div style={{background: '#f0f4f8', minHeight: '100vh'}}>
      <nav style={{
        background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{color: 'white', fontSize: '20px', fontWeight: '700'}}>
          🏦 Prestige Trust
        </div>
        <button onClick={onLogout} style={{
          background: 'rgba(255,255,255,0.2)',
          border: 'none',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          cursor: 'pointer',
          fontWeight: '600'
        }}>Logout</button>
      </nav>

      <div style={{padding: '24px', maxWidth: '480px', margin: '0 auto'}}>

        <div style={{
          background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e, #16213e)',
          borderRadius: '24px',
          padding: '28px',
          color: 'white',
          marginBottom: '24px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
        }}>
          <p style={{fontSize: '12px', opacity: '0.7', textTransform: 'uppercase', letterSpacing: '1px'}}>Total Balance</p>
          <h1 style={{fontSize: '32px', fontWeight: '700', margin: '4px 0 24px'}}>
            ${balance.toLocaleString('en-US', {minimumFractionDigits: 2})}
          </h1>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <div>
              <p style={{fontSize: '10px', opacity: '0.6', textTransform: 'uppercase'}}>Card Holder</p>
              <p style={{fontSize: '13px', fontWeight: '600'}}>Sebastine Eke</p>
            </div>
            <div>
              <p style={{fontSize: '10px', opacity: '0.6', textTransform: 'uppercase'}}>Expires</p>
              <p style={{fontSize: '13px', fontWeight: '600'}}>12/28</p>
            </div>
            <div>
              <p style={{fontSize: '10px', opacity: '0.6', textTransform: 'uppercase'}}>Account</p>
              <p style={{fontSize: '13px', fontWeight: '600'}}>**** 4321</p>
            </div>
          </div>
        </div>

        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '24px'}}>
          {[
            {icon: '✈️', label: 'Send', action: () => setPage('send')},
            {icon: '📥', label: 'Receive', action: () => alert('Coming soon!')},
            {icon: '💡', label: 'Pay Bills', action: () => alert('Coming soon!')},
            {icon: '⋯', label: 'More', action: () => alert('Coming soon!')}
          ].map((action) => (
            <div key={action.label} onClick={action.action} style={{
              background: 'white',
              borderRadius: '14px',
              padding: '16px 12px',
              textAlign: 'center',
              width: '22%',
              boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              cursor: 'pointer'
            }}>
              <div style={{fontSize: '20px', marginBottom: '8px'}}>{action.icon}</div>
              <span style={{fontSize: '12px', color: '#555', fontWeight: '600'}}>{action.label}</span>
            </div>
          ))}
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.07)'
        }}>
          <h2 style={{fontSize: '16px', color: '#1a3c5e', fontWeight: '700', marginBottom: '20px'}}>
            Recent Transactions
          </h2>
          {transactions.length === 0 ? (
            <p style={{color: '#aaa', fontSize: '14px', textAlign: 'center'}}>No transactions yet</p>
          ) : (
            transactions.slice(0, 5).map((t, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '16px'
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: '#e6eeff',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: '14px',
                  fontSize: '18px'
                }}>✈️</div>
                <div style={{flex: 1}}>
                  <p style={{fontSize: '14px', fontWeight: '600', color: '#333'}}>Sent to {t.recipient}</p>
                  <p style={{fontSize: '12px', color: '#aaa'}}>{t.date}</p>
                </div>
                <p style={{fontSize: '14px', fontWeight: '700', color: '#e74c3c'}}>
                  -${parseFloat(t.amount).toFixed(2)}
                </p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;