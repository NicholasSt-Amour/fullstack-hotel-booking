import { Link } from "react-router-dom";
import './Roomcard.css'

const RoomCard = ({ hotel, id, prix, vue, superficie, capacite }) => {
  return (
    <div className="room-card">
      <div className="content">
        <h3 className="text-xl font-bold">{hotel}</h3>
        <p className="text-gray-700">Chambre #{id}</p>
        <p className="text-gray-700">Prix: {prix}$/nuit</p>
        <p className="text-gray-700">Vue: {vue}</p>
        <p className="text-gray-700">Superficie: {superficie}m<sup>2</sup></p>
        <p className="text-gray-700">Capacité: {capacite} personnes</p>
        <Link to={`/Reservation/${id}`} className="view-details">Voir détails →</Link>
      </div>
    </div>
  );
};

export default RoomCard;

//       <img src={image} alt={name} className="w-full h-48 object-cover" />