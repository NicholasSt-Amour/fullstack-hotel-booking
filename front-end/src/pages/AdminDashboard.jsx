import React, { useState } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [reservationId, setReservationId] = useState('');
  const [clientName, setClientName] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');

  const handleConvertToRental = () => {
   
    alert('Reservation converted to rental.');
  };

  const handleWalkInRental = () => {
  
    alert('Walk-in client has rented a room.');
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="form-section">
        <h2>Convert reservation to rental</h2>
        <form>
          <label>
            Reservation ID:
            <input
              type="text"
              value={reservationId}
              onChange={(e) => setReservationId(e.target.value)}
            />
          </label>

          <label>
            Client Name:
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </label>

          <label>
            Room Number:
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
            />
          </label>

          <label>
            Check-in Date:
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
            />
          </label>

          <label>
            Check-out Date:
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
            />
          </label>

          <button type="button" onClick={handleConvertToRental}>
            Convert to Rental
          </button>
        </form>

        <h2>Client rental without reservation</h2>
        <form>
          <label>
            Client Name:
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </label>

          <label>
            Room Number:
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
            />
          </label>
          <label>
            Check-in Date:
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
            />
          </label>

          <label>
            Check-out Date:
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
            />
          </label>
          <button type="button" onClick={handleWalkInRental}>
            Register Rental
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
