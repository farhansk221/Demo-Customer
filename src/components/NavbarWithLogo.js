import React from 'react'
import DTlogo from '../DTlogo.png'
import '../components/Navbar.css'


function NavbarWithLogo() {
  return (
    <header className="header">
      <div className="logo">
        <img
          src= {DTlogo}
          alt="DoubleTick Logo"
        />
        <span></span>
      </div>
    </header>
  );
};


export default NavbarWithLogo