import React from 'react';
import "./Contact.css";
import Map from "../../components/map/Map";
import { FaPhoneAlt } from "react-icons/fa";
import { RxLapTimer } from "react-icons/rx";
import { BiSolidMapPin } from "react-icons/bi";
import ScrollToTop from '../../components/scrollToTop/ScrollToTop';


const Contact = () => {
  return (
    <>
    <div id="contact_showcase">
    <div className="contact_showcase_wrapper container">
      <h1>Contact us</h1>
    </div>
    </div>
    <section id="contact">
      <div className="contact_wrapper container">
        <div className="left">
            
        </div>
        <div className="right">

        </div>
      </div>
    </section>
    <ScrollToTop />
    </>
  )
}

export default Contact