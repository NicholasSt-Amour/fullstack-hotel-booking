import React, { useRef, useState } from 'react';

import './Navbar.css';
import nav_dropdown from '../assets/nav_dropdown.png';
import { Link } from 'react-router-dom';


const Navbar = () => {
  const [menu, setMenu] = useState("HomePage");
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  };


  return ( 
    <div className='navbar'>
      <div className="nav-logo">
        <Link to='/HomePage' onClick={() => { setMenu("HomePage") }} >
          <p>E-hotels</p>
        </Link>
      </div> 
      <img onClick={dropdown_toggle} className='nav-dropdown' src={nav_dropdown} alt="" />
      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => { setMenu("HomePage") }}><Link to='/HomePage'>Home</Link>{menu === "HomePage" ? <hr /> : null}</li>
        <li onClick={() => { setMenu("Login") }}><Link to='/Login'>Login</Link>{menu === "Login" ? <hr /> : null}</li>
      </ul>
      
    </div>
  );
};

export default Navbar;

// <li onClick={() => { setMenu("PaymentPage") }}><Link to='/PaymentPage'>Payment Page</Link>{menu === "PaymentPage" ? <hr /> : null}</li>
// <li onClick={() => { setMenu("AdminDashboard") }}><Link to='/AdminDashboard'>Admin Dashboard</Link>{menu === "AdminDashboard" ? <hr /> : null}</li>