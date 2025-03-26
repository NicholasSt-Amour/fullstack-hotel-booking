import { Link } from "react-router-dom";
import RoomCard from "../components/Roomcard";
import Deluxe from '../assets/Deluxe.png';
import VueMer from '../assets/VueMer.png';
import VueMontagne from '../assets/VueMontagne.jpg';
import './Homepage.css';
const HomePage = () => {
  return (
    <div>
        <header className="hero flex flex-col items-center justify-center text-white text-4xl">
       
        <div className="background-image"> </div>
        <div className="background-overlay"></div>
        <h1 className="center">Bienvenue à E-hotels</h1>
             
      </header>

      <section className="p-8">
      </section>
      <Link to="/Client" className="block text-center mt-6 text-blue-500">Voir toutes les chambres →</Link>
    </div>
  );
};

export default HomePage;
