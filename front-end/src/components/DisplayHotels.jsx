import React, { useEffect, useState } from "react";

const DisplayHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch hotel data from backend
    const fetchHotels = async () => {
      try {
        const response = await fetch("http://localhost:8080/hotels");
        const data = await response.json();
        setHotels(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching hotels:", error);
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Hotel Listings</h2>

      {loading ? (
        <p>Loading hotels...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotels.map((hotel) => (
            <div
              key={hotel.id || hotel.nom}
              className="border rounded-xl shadow-md p-4 bg-white"
            >
              <h3 className="text-lg font-semibold">{hotel.nom}</h3>
              <p><strong>Address:</strong> {hotel.adresse}</p>
              <p><strong>Category:</strong> {hotel.classe}</p>
              <p><strong>Email:</strong> {hotel.courriel}</p>
              <p><strong>Phone:</strong> {hotel.telephone}</p>
              <p><strong>Number of Rooms:</strong> {hotel.nb_chambres}</p>
              {/* Add more hotel fields as needed */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DisplayHotels;
