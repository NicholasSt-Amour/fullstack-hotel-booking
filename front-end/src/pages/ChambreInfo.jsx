import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import '../style/RoomListing.css'; 
import FullRoomInfo from "../components/FullRoomInfoCard";

export default function ChambreInfo() {
    const { id } = useParams(); // Récupère l'ID depuis l'URL
    const [room, setRoom] = useState(null);
    const [problemes, setProblemes] = useState([]);
    const [commmodites, setCommodites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchRoomDetails = async () => {
        try {
          const response = await fetch(`http://localhost:8080/rooms/${id}`);
          const data = await response.json();
          setRoom(data);

          console.log("Room data:", data);  // Log the fetched data to check its structure

        } catch (error) {
          console.error("Erreur lors de la récupération des détails:", error);
        } finally {
          setLoading(false);
        }
      };

      const fetchProblemDetails = async () => {
        try {
          const response = await fetch(`http://localhost:8080/problemes/${id}`);
          const data = await response.json();
          setProblemes(data);
        } catch (error) {
          console.error("Erreur lors de la récupération des détails:", error);
        } finally {
          setLoading(false);
        }
      };

      const fetchCommoditesDetails = async () => {
        try {
          const response = await fetch(`http://localhost:8080/commodites/${id}`);
          const data = await response.json();
          setCommodites(data);
        } catch (error) {
          console.error("Erreur lors de la récupération des détails:", error);
        } finally {
          setLoading(false);
        }
      };
      
      const fetchData = async () => {
        await Promise.all([fetchRoomDetails(), fetchProblemDetails(), fetchCommoditesDetails()]);
        setLoading(false);
      };

      fetchData();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!room) return <p>Aucune chambre trouvée.</p>;

    return (<div className="RoomListing">
        <h2 className="text-xl font-bold mb-4">Information sur la chambre</h2>
  
        {loading ? (
          <p>Loading rooms...</p>
        ) : (
          <div className="container">
            {room.map((room) => {
                localStorage.setItem("prix", room.prix);
                localStorage.setItem("chambre_id", room.chambre_id);
                
                console.log("Stored chambre_id:", room.chambre_id);
                console.log("Stored prix:", room.prix);
                console.log("Stored nas:", localStorage.getItem("nas"));
              
              return (
              <FullRoomInfo
              key={room.chambre_id}
              id={room.chambre_id}
              hotel={room.nom}
              adresse={room.adresse}
              prix={room.prix}
              superficie={room.superficie}
              vue={room.type_vue}
              capacite={room.capacite}
              extensible={room.extensible}
              problemes={problemes}
              email={room.courriel}
              telephone={room.telephone}
              commmodites={commmodites}
              />
              );
})}
          </div>
        )}
      </div>
    );
}