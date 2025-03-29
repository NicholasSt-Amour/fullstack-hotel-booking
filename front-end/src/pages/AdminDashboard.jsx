import React, { useState} from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [successMessage, setSuccessMessage] = useState('');
  // State for the "Convert reservation to rental" form
  const [reservationId, setReservationId] = useState('');
  const [clientID1, setClientID1] = useState('');
  const [employeeId1, setEmployeeId1] = useState('');
  const [roomNumber1, setRoomNumber1] = useState('');
  const [checkInDate1, setCheckInDate1] = useState('');
  const [checkOutDate1, setCheckOutDate1] = useState('');
  const [paymentStatus1, setPaymentStatus1] = useState('');
  const [amount1, setAmount1] = useState('');
  const [paymentMethod1, setPaymentMethod1] = useState('');
  // State for the "Client rental without reservation" form
  const [clientID2, setClientID2] = useState('');
  const [employeeId2, setEmployeeId2] = useState('');
  const [roomNumber2, setRoomNumber2] = useState('');
  const [checkInDate2, setCheckInDate2] = useState('');
  const [checkOutDate2, setCheckOutDate2] = useState('');
  const [paymentStatus2, setPaymentStatus2] = useState('');
  const [amount2, setAmount2] = useState('');
  const [paymentMethod2, setPaymentMethod2] = useState('');

  const fetchReservationData = async (reservationId) => {
    if (!reservationId) return;

    try {
      const response = await fetch(`http://localhost:8080/reservations/${reservationId}`);
      const data = await response.json();
      
      if (data) {
        setCheckInDate1(data.date_debut);
        setCheckOutDate1(data.date_fin);
        setAmount1(data.prix); // Assuming montant_total = prix
        setClientID1(data.client_id);
        setRoomNumber1(data.chambre_id); // Assuming chambre_id is roomNumber
      }
    } catch (error) {
      console.error('Error fetching reservation data:', error);
    }
  };
  const RegisterClient = async (clientID2,checkInDate2) =>{
    if (!clientID2 || !checkInDate2) return;
    try {
      const response = await fetch('http://localhost:8080/create-client', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nas: clientID2,  // Sending the client ID as 'nas'
          date_enregistrement: checkInDate2,  // Sending the check-in date as 'date_enregistrement'
        }),
      });

      const data = await response.json();
      console.log('Success:', data);
      setSuccessMessage('Client registered successfully!');
      window.alert('Client registered successfully!');
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  
  
  // Handle form submissions
  const handleSubmit = async (e, formType) => {
    e.preventDefault();

    let formData;
    let successMsg = '';
    if (formType === 'reservation') {
      formData = {
        reservationId,
        checkInDate: checkInDate1,
        checkOutDate: checkOutDate1,
        amount: amount1,
        paymentMethod: paymentMethod1,
        paymentStatus: paymentStatus1,
        clientID: clientID1,
        roomNumber: roomNumber1,
        employeeId: employeeId1,
      };
      successMsg = 'Reservation successfully converted to rental!';
    } else {
      formData = {
        checkInDate: checkInDate2,
        checkOutDate: checkOutDate2,
        amount: amount2,
        paymentMethod: paymentMethod2,
        paymentStatus: paymentStatus2,
        clientID: clientID2,
        roomNumber: roomNumber2,
        employeeId: employeeId2,
      };
      successMsg = 'Rental location successfully registered!';
    }

    try {
      const response = await fetch('http://localhost:8080/location', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Success:', data);
      setSuccessMessage(successMsg);
      window.alert(successMsg);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="form-section">
        <h2>Convert reservation to rental</h2>
        <form onSubmit={(e) => handleSubmit(e, 'reservation')}>
          {/* Form fields for Convert reservation to rental */}
          <label>
            Reservation ID:
            <input
              type="text"
              value={reservationId}
              onChange={(e) => {
                setReservationId(e.target.value);
              }}
            />
            <button type="button" onClick={() => fetchReservationData(reservationId)} >Fetch </button>
          </label>
          <label>
            Check-in Date:
            <input
              type="date"
              value={checkInDate1}
              onChange={(e) => setCheckInDate1(e.target.value)}
            />
          </label>
          <label>
            Check-out Date:
            <input
              type="date"
              value={checkOutDate1}
              onChange={(e) => setCheckOutDate1(e.target.value)}
            />
          </label>
          <label>
            Total Amount:
            <input
              type="number"
              value={amount1}
              onChange={(e) => setAmount1(e.target.value)}
            />
          </label>
          <label>
            Payment Method:
            <select
              value={paymentMethod1}
              onChange={(e) => setPaymentMethod1(e.target.value)}
            >
              <option value="">Select Payment Method</option>
              <option value="Carte de crédit">Carte de crédit</option>
              <option value="Espèces">Espèces</option>
              <option value="Virement bancaire">Virement bancaire</option>
            </select>
          </label>
          <label>
            Payment Status:
            <select
              value={paymentStatus1}
              onChange={(e) => setPaymentStatus1(e.target.value)}
            >
              <option value="">Select Payment Status</option>
              <option value="Payé">Payé</option>
              <option value="En attente">En attente</option>
              <option value="Annulé">Annulé</option>
            </select>
          </label>
          <label>
            Client ID:
            <input
              type="text"
              value={clientID1}
              onChange={(e) => setClientID1(e.target.value)}
            />
          </label>
          <label>
            Room Number:
            <input
              type="text"
              value={roomNumber1}
              onChange={(e) => setRoomNumber1(e.target.value)}
            />
          </label>
          <label>
            Employee ID:
            <input
              type="text"
              value={employeeId1}
              onChange={(e) => setEmployeeId1(e.target.value)}
            />
          </label>
         
          <button type="submit">Convert to Rental</button>
         
          {successMessage && <div className="success-message">{successMessage}</div>}
        </form>

        <h2>Client rental without reservation</h2>
        <form onSubmit={(e) => handleSubmit(e, 'noReservation')}>
          {/* Form fields for Client rental without reservation */}
          <h3>Register new client</h3>
          <label>
           Client_ID
            <input
              type="text"
              value={clientID2}
              onChange={(e) => setClientID2(e.target.value)}
            />
          </label>

          <label>
            Date d'enregistrement:
            <input
              type="date"
              value={checkInDate2}
              onChange={(e) => setCheckInDate2(e.target.value)}
            />
            <button type="button" onClick={() => RegisterClient(clientID2,checkInDate2)} >Register client </button>
            {successMessage && <div className="success-message">{successMessage}</div>}
            </label>
          <h3>Register location</h3>
          <label>
            Check-in Date:
            <input
              type="date"
              value={checkInDate2}
              onChange={(e) => setCheckInDate2(e.target.value)}
            />
          </label>
          <label>
            Check-out Date:
            <input
              type="date"
              value={checkOutDate2}
              onChange={(e) => setCheckOutDate2(e.target.value)}
            />
          </label>
          <label>
            Total Amount:
            <input
              type="number"
              value={amount2}
              onChange={(e) => setAmount2(e.target.value)}
            />
          </label>
          <label>
            Payment Method:
            <select
              value={paymentMethod2}
              onChange={(e) => setPaymentMethod2(e.target.value)}
            >
              <option value="">Select Payment Method</option>
              <option value="Carte de crédit">Carte de crédit</option>
              <option value="Espèces">Espèces</option>
              <option value="Virement bancaire">Virement bancaire</option>
            </select>
          </label>
          <label>
            Payment Status:
            <select
              value={paymentStatus2}
              onChange={(e) => setPaymentStatus2(e.target.value)}
            >
              <option value="">Select Payment Status</option>
              <option value="Payé">Payé</option>
              <option value="En attente">En attente</option>
              <option value="Annulé">Annulé</option>
            </select>
          </label>
          <label>
            Client ID:
            <input
              type="text"
              value={clientID2}
              onChange={(e) => setClientID2(e.target.value)}
            />
          </label>
          <label>
            Room Number:
            <input
              type="text"
              value={roomNumber2}
              onChange={(e) => setRoomNumber2(e.target.value)}
            />
          </label>
          <label>
            Employee ID:
            <input
              type="text"
              value={employeeId2}
              onChange={(e) => setEmployeeId2(e.target.value)}
            />
          </label>
          <button type="submit">Register Rental</button>
          {successMessage && <div className="success-message">{successMessage}</div>}
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
