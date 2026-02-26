import React from 'react';
import "./Map.css";

const Map = () => {
  return (
   <>
     <section id="map">
           <div className="map_wrapper">
             <iframe className='map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1696.8410376632057!2d-147.71763575960435!3d64.8308013778217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x513245bbfcb78563%3A0x1c55f484ad268ce!2zS0PigJlzIEtpdGNoZW4!5e0!3m2!1sen!2sgh!4v1769340003818!5m2!1sen!2sgh" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
           </div>
         </section>
   </>
  )
}

export default Map