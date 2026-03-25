import React from 'react';

import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="nav">
        <div className="li">
        <Link to="/" >Home</Link>
        <Link to="/about" >About</Link>
        <Link to="/contact" >Contact</Link>
        <Link to="/carrier" >Carrier</Link>
        <Link to="/services">Services</Link>
        </div>
    </div>
  )
}

export default Navbar