import React, { useEffect, useState } from "react";

const DisplayRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch room data from backend
    const fetchRooms = async () => {
      try {
        const response = await fetch("http://localhost:8080/hotels");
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
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Room Listings</h2>

      {loading ? (
        <p>Loading rooms...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room, index) => (
            <div
              key={room.id_chambre || index}
              className="border rounded-xl shadow-md p-4 bg-white"
            >
              <h3 className="text-lg font-semibold">Room #{room.id_chambre || index + 1}</h3>
              <p><strong>Price:</strong> ${room.prix}</p>
              <p><strong>Capacity:</strong> {room.capacite} people</p>
              <p><strong>View Type:</strong> {room.type_vue}</p>
              <p><strong>Extendable:</strong> {room.extensible ? "Yes" : "No"}</p>
              <p><strong>Damages:</strong> {room.dommages || "None"}</p>
              {/* Add other fields you want to show */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DisplayRooms;
