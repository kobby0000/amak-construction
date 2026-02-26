import React from 'react';
import "./Reviews.css";
import { MdOutlineDirectionsBike } from "react-icons/md";
import { IoMegaphoneOutline } from "react-icons/io5";
import { MdReviews } from "react-icons/md";
import Openinghours from '../../components/hours/Openinghours';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';


const Reviews = () => {
  return (
    <>
      <section id="reviews_showcase">
        <div className="reviews_showcase_wrapper">
          < MdReviews className='speak' />
          <h1>What our Customers Say</h1>
          <a href="http://" target="_blank" rel="noopener noreferrer">  <span><MdOutlineDirectionsBike /> </span>1707 Cushman St.Fairbanks, Alaska 99701</a>
        </div>
      </section>
      <section id='reviews_main'>
        <h2>Reviews</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus mollitia laboriosam totam nihil nemo quia voluptatibus nam quas cum laborum.</p>
        <div className="reviews_main_wrapper container">
          <img src="/public/review1.png" alt="" />
          <img src="/public/review2.png" alt="" />
          <img src="/public/review3.png" alt="" />
          <img src="/public/review4.png" alt="" />
          <img src="/public/review5.png" alt="" />
          <img src="/public/review3.png" alt="" />
          <img src="/public/review6.png" alt="" />
          <img src="/public/review5.png" alt="" />
        </div>
      </section>
      <Openinghours />
      <ScrollToTop />
    </>
  )
}

export default Reviews