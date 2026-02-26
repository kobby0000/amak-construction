import React from 'react';
import './Openinghours.css'; 
import { FaPhoneAlt } from "react-icons/fa";
import { RxLapTimer } from "react-icons/rx";
import { BiSolidMapPin } from "react-icons/bi";

const Openinghours = () => {
  return (
    <>
      <section id="opening">
        <div className="opening_wrapper container">
          <div className="time">
            <p className="heading"><FaPhoneAlt className='icon' /> Phone</p>
            <div className="main">
              <p>+1 907-451-9000</p>
            </div>
          </div>
          <div className="days">
            <p className="heading"> <RxLapTimer className='icon' /> Operating Hours</p>
            <div className="main">
              <p>Wednessday - Sunday</p>
            </div>
          </div>
          <div className="location">
            <p className="heading"><BiSolidMapPin className='icon' /> Address</p>
            <p className='address'>1707 S Cushman Street, Fairbanks, AK, United States, 99701</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Openinghours