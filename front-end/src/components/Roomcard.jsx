import { Link } from "react-router-dom";
import './Roomcard.css'

const RoomCard = ({ id, name, price, image }) => {
  return (
    <div className="room-card">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="content">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="text-gray-700">{price}€/nuit</p>
        <Link to={`/HomePage`} className="view-details">Voir détails →</Link>
      </div>
    </div>
  );
};

export default RoomCard;
