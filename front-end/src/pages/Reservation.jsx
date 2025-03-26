import React, { useState } from 'react';

const Reserver = () => {
    const nas = localStorage.getItem("nas");
    const prix = localStorage.getItem("prix");
    const chambre_id = localStorage.getItem("chambre_id");

    if (!nas || !prix || !chambre_id) {
        return <div>Required data missing, please go back to the previous page.</div>;;
      }

    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [reservation_complete, setReservationState] = useState('');

    // Handle form submissions
    const handleSubmit = async (e) => {
    e.preventDefault();
    setReservationState('');

    let formData = {
        date_debut: checkInDate,
        date_fin: checkOutDate,
        client_id: nas,
        chambre_id: chambre_id,
        prix: prix,
      };
    
      console.log("Sending data:", formData); 

    try {
      const response = await fetch('http://localhost:8080/reservation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Success:', data);
      setReservationState(true);
    } catch (error) {
      console.error('Error:', error);
    }
}

  return (
    <div className="admin-dashboard">
      <h1>Réservation de la chambre</h1>

      <div className="form-section">
        <h2>Choisir les date de réservation</h2>
        <form onSubmit={(e) => handleSubmit(e)}>
          {/* Form fields for Convert reservation to rental */}
          <label>
            Date de début:
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
            />
          </label>
          <label>
            Date de fin:
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
            />
          </label>
          <button type="submit"> Réserver
          </button>
          {reservation_complete && (
            <label> Votre réservation est complète pour le 
             {checkInDate} au {checkOutDate} dans la chambre #{chambre_id} </label>)}
        </form>
      </div>
    </div>
  );
};

export default Reserver;