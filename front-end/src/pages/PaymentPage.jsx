import React, { useState } from 'react';
import './Payment.css';

const PaymentPage = () => {
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [rentalId, setRentalId] = useState('');

  const handlePayment = () => {
    
    alert('Payment processed successfully.');
  };

  return (
    <div className="payment">
      <h1>Payment</h1>

      <div className="payment-form">
        <form>
          <label>
            Rental ID:
            <input
              type="text"
              value={rentalId}
              onChange={(e) => setRentalId(e.target.value)}
            />
          </label>

          <label>
            Total Amount:
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>

          <label>
            Payment Method:
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="credit-card">Carte de crédit</option>
              <option value="cash">Espèces</option>
              <option value="bank-transfer">Virement bancaire</option>
            </select>
          </label>

          <button type="button" onClick={handlePayment}>
            Process Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
