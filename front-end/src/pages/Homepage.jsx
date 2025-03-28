import { Link } from "react-router-dom";
import './Homepage.css';
const HomePage = () => {
  return (
    <div>
        <header className="hero flex flex-col items-center justify-center text-white text-4xl">
       
        <div className="background-image"> </div>
        <div className="background-overlay"></div>
        <h1 className="center">Bienvenue à E-hotels</h1>
             
      </header>
      <div className="content">
      <Link to="/Login" className="block text-center mt-6 text-blue-500">Voir toutes les chambres →</Link>
      </div>
    </div>
  );
};

export default HomePage;
