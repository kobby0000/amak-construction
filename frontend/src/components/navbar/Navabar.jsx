import React, { useState, useEffect } from 'react';
import "./Navar.css";
import { RiMenuFoldLine } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';

const Navabar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleMenuClick = () => {
    setToggleMenu(!toggleMenu);
  }

  const closeMenu = () => {
    setToggleMenu(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav id="navbar" className={isScrolled ? 'navbar_scrolled' : ''}>
        <div className=' navbar_wrapper container'>
          <Link to="/"><img className='logo' src="/logo.png" alt="OMAK Heights logo" /></Link>
          {/* <h2>OMAK Heights</h2> */}
          
          <ul className={`nav_links ${toggleMenu ? 'nav_active' : ''}`}>
            <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink> </li>
            <li><NavLink to="/about-us" className={({ isActive }) => isActive ? 'active' : ''}>About us</NavLink></li>
            <li><NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Services</NavLink></li>
            <li><NavLink to="/reviews" className={({ isActive }) => isActive ? 'active' : ''}>Projects</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
          </ul>
          <div className="number">
            <FaPhoneAlt className='icon'/>
            <Link to="/location">+1 907-451-9000</Link>
          </div>
          <RiMenuFoldLine onClick={handleMenuClick} className='menu' />
        </div>
      </nav>
      {toggleMenu && (
        <div className="mobile_menu">
          <Link to="/"  onClick={closeMenu}><img className='logo' src="/logotwo.png" alt="KC's Kitchen logo" /></Link>
          <IoClose onClick={closeMenu} className='close_menu' />
          <ul>
            <li><NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
            <li><NavLink to="/about-us" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>About us</NavLink></li>
            <li><NavLink to="/menu" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Our Menu</NavLink></li>
            <li><NavLink to="/reviews" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Reviews</NavLink></li>
            <li><NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Contactn</NavLink></li>
          </ul>
        </div>
      )}
    </>
  )
}

export default Navabar