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
        <h2 className="text-2xl font-bold">Nos chambres populaires</h2>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <RoomCard name="Suite Deluxe" price="120" image={Deluxe} />
          <RoomCard name="Vue Mer" price="80" image={VueMer}/>
          <RoomCard name="Vue Montagne" price="200" image={VueMontagne} />
        </div>
      </section>

      <Link to="/HomePage" className="block text-center mt-6 text-blue-500">Voir toutes les chambres →</Link>
    </div>
  );
};

export default HomePage;
