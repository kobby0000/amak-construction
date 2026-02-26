import React, { useRef } from 'react';
import "./About.css";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop.jsx";
import { AiFillTikTok,  AiFillInstagram} from "react-icons/ai";
import { FaSquareFacebook, FaEye,FaBullseye  } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";





const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effect - left moves slower, right moves faster
  // const leftY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  // const rightY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  // const leftRotate = useTransform(scrollYProgress, [0, 1], [20, -20]);
  // const rightRotate = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  // const flipVariants = {
  //   hidden: {
  //     opacity: 0,
  //     rotateY: 60,
  //     scale: 0.9
  //   },
  //   visible: (custom) => ({
  //     opacity: 1,
  //     rotateY: 0,
  //     scale: 1,
  //     transition: {
  //       duration: 0.8,
  //       delay: custom * 0.1,
  //       ease: "easeOut"
  //     }
  //   }),
  //   exit: {
  //     opacity: 0,
  //     rotateY: -10,
  //     scale: 0.9,
  //     transition: { duration: 0.6 }
  //   }
  // };

  return (
    <>
      <section id="about_showcase">
        <div className="about_showcase_wrapper ">
          <div className="heading">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="showcase_tag">About Us</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h1>Where Precision Engineering Meets Visionary Design.</h1>
            </motion.div>
          </div>
          <div className="oval"></div>
        </div>
      </section>

      <section id="about_story">
      <div className="about_story_wrapper container">
        <div className="left">
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
          <span className="head_tag">Our Story</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
          <h2>Building Dreams, Delivering Excellence</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
          <p>At Amak Construction, we are committed to transforming visions into reality through innovative design and meticulous craftsmanship. With over a decade of experience in the industry, we have built a reputation for excellence and reliability. <br/><br/>  Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit, reprehenderit nihil iure dolore corporis facilis rem ab voluptatem dolorum perferendis id expedita tempora earum nemo aspernatur aliquam cum dignissimos qui?</p>
            </motion.div>
        </div>
        <div className="right">
          <div className="card">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
            <img src="/image18.jpg" alt="" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1}}
              transition={{ duration: 0.3, delay: 0.3}}
              viewport={{ once: true, amount: 0.3 }}
            >
            <div className="text_content">
              <p className="name">Michael Mitchwood</p>
              <span className="title">CEO & Founder</span>
            </div>
            </motion.div>
              <div className="socials">
           
                <a href="http://" target="_blank" rel="noopener noreferrer"><AiFillTikTok /></a>
                <a href="http://" target="_blank" rel="noopener noreferrer"><AiFillInstagram /></a>
                <a href="http://" target="_blank" rel="noopener noreferrer"><FaSquareFacebook /></a>
                <a href="http://" target="_blank" rel="noopener noreferrer"><IoLogoYoutube /></a>
              </div>
          </div>
        </div>
      </div>
      </section>

      {/* ================================================= */}

<section id="about_beliefs">
  <div className="about_beliefs_wrapper container">
    <div className="heading">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="showcase_tag">Our Core Beliefs</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>Building a Better Future, One Project at a Time</h2>
      </motion.div>
      <p>At Amak Construction, we believe in the power of innovation and integrity to shape the future of construction. Our commitment to excellence drives every project we undertake, ensuring that each building we create is not only structurally sound but also a testament to our dedication to quality and sustainability.</p>
    </div>
    <div className="bottom">
      <div className="card">
        <FaEye />
        <h3>Innovation</h3>
        <p>We embrace cutting-edge technology and creative solutions to deliver projects that exceed expectations.</p>
      </div>
      <div className="card">
        <FaBullseye />
        <h3>Mision</h3>
        <p>We conduct our business with honesty and transparency, building trust with our clients and partners.</p>
      </div>
    </div>
  </div>
</section>
       {/* ================================================= */}

      <ScrollToTop />
    </>
  )
}

export default About