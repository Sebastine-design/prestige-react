import React, { useState, useEffect } from 'react';

function SendMoney({ onBack }) {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const savedBalance = localStorage.getItem('balance');
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }
  }, []);

  function handleSend() {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount!');
      return;
    }
    if (parseFloat(amount) > balance) {
      alert('Insufficient funds! 😬');
      return;
    }

    const newBalance = balance - parseFloat(amount);
    localStorage.setItem('balance', newBalance);

    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    transactions.unshift({
      amount: parseFloat(amount),
      recipient: recipient || 'Unknown',
      date: new Date().toLocaleString()
    });
    localStorage.setItem('transactions', JSON.stringify(transactions));

    alert('Transfer Successful! 🎉 $' + parseFloat(amount).toFixed(2) + ' has been sent!');
    onBack();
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
        <div style={{display: 'flex', alignItems: 'center', gap: '14px'}}>
          <button onClick={onBack} style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer'
          }}>←</button>
          <span style={{color: 'white', fontSize: '18px', fontWeight: '700'}}>Send Money</span>
        </div>
      </nav>

      <div style={{padding: '24px', maxWidth: '480px', margin: '0 auto'}}>

        <div style={{
          background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
          borderRadius: '20px',
          padding: '30px',
          color: 'white',
          textAlign: 'center',
          marginBottom: '24px'
        }}>
          <p style={{fontSize: '14px', opacity: '0.8', marginBottom: '16px'}}>Enter Amount</p>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px'}}>
            <span style={{fontSize: '32px', fontWeight: '700'}}>$</span>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: '2px solid rgba(255,255,255,0.5)',
                color: 'white',
                fontSize: '36px',
                fontWeight: '700',
                width: '180px',
                textAlign: 'center',
                outline: 'none'
              }}
            />
          </div>
          <p style={{fontSize: '13px', opacity: '0.7'}}>
            Available balance: <strong>${balance.toLocaleString('en-US', {minimumFractionDigits: 2})}</strong>
          </p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
          marginBottom: '16px'
        }}>
          <h2 style={{fontSize: '16px', color: '#1a3c5e', fontWeight: '700', marginBottom: '16px'}}>
            Recipient Details
          </h2>

          <input
            type="text"
            placeholder="Account Name"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            style={{
              width: '100%',
              padding: '14px',
              border: '1px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '15px',
              marginBottom: '16px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />

          <input
            type="text"
            placeholder="Note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{
              width: '100%',
              padding: '14px',
              border: '1px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '15px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          onClick={handleSend}
          style={{
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(135deg, #1a3c5e, #2e86c1)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          ✈️ Send Money
        </button>

      </div>
    </div>
  );
}

export default SendMoney;