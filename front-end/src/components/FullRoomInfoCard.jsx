import { Link } from "react-router-dom";
import './Roomcard.css';
import './RoomInfoContainer.css';

const FullRoomInfo = ({ hotel, adresse, telephone, id, prix, vue, superficie, extensible, email, commmodites, problemes }) => {
  return (
    <div>
    <div className="room-container">
      <div className="content">
        <h3 className="text-xl font-bold">{hotel}</h3>
        <p className="text-gray-700">Chambre #{id}</p>
        <p className="text-gray-700">Adresse: {adresse}</p>
        <p className="text-gray-700">Prix: {prix}$/nuit</p>
        <p className="text-gray-700">Vue: {vue}</p>
        <p className="text-gray-700">Superficie: {superficie}m<sup>2</sup></p>
        <p className="text-gray-700">Extensible?: {extensible}</p>
        <p className="text-gray-700">Contact: {email}, {telephone}</p>
        <Link to={`/Reservation`} className="view-details">Réserver →</Link>
      </div>

      <div className="commodite-container">
      {commmodites.length > 0 && (
      <div className="content">
      <h3 className="text-xl font-bold">Commodités offertent:</h3>
      {commmodites.map((commo, index) => (
            <div key={index} className="probleme-card">
              <h4 className="text-xl font-bold">{commo.commodite}</h4>
              <p className="text-gray-700">{commo.description}</p>
            </div>
        ))}
      </div>
      )}
      </div>
      </div>
      
      <div className="problemes-container">
      {problemes.length > 0 && (
      <div className="content">
        <div className="probleme-header">
          <img src={"/attention.png"} className="warning-icon" />
          <h3 className="text-xl font-bold">Problèmes possible avec la chambre:</h3>
      </div>
      {problemes.map((prob, index) => (
            <div key={index} className="probleme-card">
              <h4 className="text-xl font-bold">{prob.probleme}</h4>
              <p className="text-gray-700">{prob.description}</p>
            </div>
        ))}
      </div>
      )}
      </div>
      </div>
  );
};

export default FullRoomInfo;

//       <img src={image} alt={name} className="w-full h-48 object-cover" />