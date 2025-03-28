import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import nav_dropdown from '../assets/nav_dropdown.png';

const Navbar = () => {
  const [menu, setMenu] = useState("HomePage");
  const [isClientLoggedIn, setIsClientLoggedIn] = useState(false);
  const menuRef = useRef();

  // Check if a client is logged in
  useEffect(() => {
    const nas = localStorage.getItem("nas");
    console.log(nas);
    setIsClientLoggedIn(!!nas); // Convert to boolean
  }, []);

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  };

  return ( 
    <div className='navbar'>
      <div className="nav-logo">
        <Link to='/HomePage' onClick={() => setMenu("HomePage")}>
          <p>E-hotels</p>
        </Link>
      </div> 
      <img onClick={dropdown_toggle} className='nav-dropdown' src={nav_dropdown} alt="menu" />
      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => setMenu("HomePage")}><Link to='/HomePage'>Home</Link>{menu === "HomePage" ? <hr /> : null}</li>
        <li onClick={() => setMenu("Login")}><Link to='/Login'>Login</Link>{menu === "Login" ? <hr /> : null}</li>

        {/* Show "Update Information" only if the client is logged in */}
        {isClientLoggedIn && (
          <li onClick={() => setMenu("Update Information")}><Link to='/Update'>Update Information</Link>{menu === "Update Information" ? <hr /> : null}</li>
        )}
      </ul>
    </div>
  );
};

export default Navbar;
