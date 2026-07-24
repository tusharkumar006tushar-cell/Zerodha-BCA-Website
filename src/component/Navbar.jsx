import React from 'react';
import "./Navbar.css"

import { Link } from 'react-router-dom';



const Navbar = () => {
  return (
    <div className='parent'>
        <div className='logo'>
            <img src="https://zerodha.com/static/images/logo.svg" alt="" />
        </div>
        <div className='options'>
            <ul>
                <li> <Link to="/Signup">Signup </Link> </li>
                <li><Link to="/About">About</Link> </li>
                <li><Link to="/Product">Product </Link> </li>
                <li><Link to="/Pricing">Pricing </Link></li>
                <li><Link to="/Support">Support</Link></li>
                 
            </ul>
           
        </div>
        
      
    </div>
  );
}

export default Navbar;
