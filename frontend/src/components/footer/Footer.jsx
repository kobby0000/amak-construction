import React from 'react';
import "./Footer.css";
import { FaFacebook } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { RxLapTimer } from "react-icons/rx";
import { BiSolidMapPin } from "react-icons/bi";
import { ImYelp } from "react-icons/im";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <footer id='footer'>
        <div className="footer_wrapper container">
          <div className="left">
            <Link to='/'><img src="/public/logo.png" alt="" className="logo" /></Link>
            
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur modi in dolores nostrum nesciunt architecto amet.</p>
            <div className="socials">
              <a href="https://web.facebook.com/profile.php?id=100076002730074" target="_blank" rel="noopener noreferrer"><FaFacebook className='icon'/></a>
              <a href="https://www.yelp.com/biz/kcs-kitchen-fairbanks?osq=Asian+Fusion" target="_blank" rel="noopener noreferrer"><ImYelp className='icon'/></a>
              
            </div>
          </div>
          <div className="links">
            <ul>
            <p className='title'>Menu Links</p>
              <li><a href="">Home</a></li>
               <li><a href="">About us</a></li>
                <li><a href="">Menu</a></li>
                 <li><a href="">Review</a></li>
                  <li><a href="">Contact</a></li>
            </ul>
          </div>
          <div className="policy">
            <p className="title">Legal Terms</p>
            <p>Privacy policy</p>
            <p>Terms and Conditions</p>
            <p>Cookie Policy</p>
          </div>
          <div className="contact">
            <p className='title'>Contact Info</p>
            <div className="content">
          <span className="address"> <BiSolidMapPin className='icon'/> <a href="" target="_blank" rel="noopener noreferrer"> 1707 Cushman St.Fairbanks, Alaska 99701</a></span>
           <span className='phone'><FaPhoneAlt className='icon'/> <a  href="http://" target="_blank" rel="noopener noreferrer"> +1 907-451-9000</a></span>
            </div>
          </div>
        </div>
           <div className="bottom_wrapper container">
              <small className="copy">All rights reserved © by KC's Kitchen {new Date().getFullYear()} </small>
            <small>
            <a href="http://" target="_blank" rel="noopener noreferrer">Developed by BearHunter Tech</a>
            </small>
        </div>
      </footer>
    </>
  )
}

export default Footer