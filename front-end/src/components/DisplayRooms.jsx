import React, { useEffect, useState } from "react";
import RoomCard from "./Roomcard";
import '../style/RoomListing.css'; 

const DisplayRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch hotel data from backend
    const fetchRooms = async () => {
      try {
        const response = await fetch("http://localhost:8080/rooms");
        const data = await response.json();
        setRooms(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching rooms:", error);
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="RoomListing">
      <h2 className="text-xl font-bold mb-4">Room Listings</h2>

      {loading ? (
        <p>Loading rooms...</p>
      ) : (
        <div className="RoomListing-grid">
          {rooms.map((room) => (
            <RoomCard
            key={room.chambre_id}
            hotel={room.nom}
            id={room.chambre_id}
            prix={room.prix}
            superficie={room.superficie}
            vue={room.type_vue}
            capacite={room.capacite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
//<h3 className="text-lg font-semibold">{hotel.nom}</h3>
export default DisplayRooms;
