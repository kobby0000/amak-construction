import React, { useEffect, useRef, useState } from 'react';
import "./Home.css";
import { Link } from 'react-router-dom';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop.jsx';
import { motion } from 'framer-motion';
// import Map from '../../components/map/Map';
import bgVideo from "/landvideo.mp4";
import { MdHdrStrong, MdKeyboardDoubleArrowRight, MdArchitecture, MdDesignServices, MdOutlineSupport } from "react-icons/md";
import { GiModernCity, GiSpookyHouse } from "react-icons/gi";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaHelmetSafety } from "react-icons/fa6";
import { GoProjectSymlink } from "react-icons/go";
import { SiRenovate, SiBuildkite } from "react-icons/si";
import Accordion from '../../components/dropdown/Dropdown.jsx';



const Home = () => {
  const faqItems = [
    {
      title: 'What services do you offer?',
      content: 'We offer a comprehensive range of construction services including architectural design, structural design, construction works, consultation, house renovation, and project planning. All services are tailored to meet your specific needs.'
    },
    {
      title: 'How long does a typical project take?',
      content: 'Project duration varies based on complexity and scope. Residential projects typically take 3-6 months, while commercial projects may take longer. We provide detailed timelines during the consultation phase.'
    },
    {
      title: 'Do you provide free consultations?',
      content: 'Yes! We offer free initial consultations to discuss your project requirements, budget, and timeline. Contact us via WhatsApp at 0554256257 or through our contact form to schedule your consultation.'
    },
    {
      title: 'What safety measures do you implement?',
      content: 'Safety is our top priority. We adhere to strict safety protocols, use certified equipment, conduct regular safety training, and maintain comprehensive insurance coverage for all our projects.'
    },
    {
      title: 'Can I see previous projects?',
      content: 'Absolutely! We have completed 20+ successful projects. Visit our Projects page to view our portfolio and see examples of our work. You can also request references from satisfied clients.'
    }
  ];

  // const text = `At Amak Construction, we are committed to delivering the highest quality in every project we undertake. Our team of skilled professionals uses the best materials and adheres to strict quality control measures to ensure that our constructions are durable, safe, and aesthetically pleasing. We take pride in our attention to detail and our dedication to exceeding our clients' expectations, making us a trusted choice for all your construction needs.`;
  const text = `We are a collective of builders, thinkers, and problem-solvers dedicated to redefining the construction experience. At our core, we believe that high-quality craftsmanship shouldn’t be a relic of the past, but a standard for the future.

By integrating modern technology with time-tested techniques, we’ve moved past the traditional "dust and delays" of the industry. Our team is driven by a simple mission: to execute complex designs with surgical precision and total transparency. We don't just build structures; we build the backdrop for your future.`

  const truncateWords = (str, num) => {
    const words = str.split(" ");
    return words.length > num
      ? words.slice(0, num).join(" ") + "..."
      : str;
  };

  // const videoRef = useRef(null);
  // useEffect(() => {
  //   const v = videoRef.current;
  //   if (!v) return;
  //   // Ensure muted is set (required for autoplay in many browsers)
  //   v.muted = true;
  //   const playPromise = v.play();
  //   if (playPromise !== undefined) {
  //     playPromise.catch(() => {});
  //   }
  // }, []);

  return (
    <>
      <section id="home_showcase">
        <div className='home_showcase_wrapper container'>
          <div className="left">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span>Master Builders</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h1>Turning Dreams into Durable RealityPrecision.</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p>Reliable Construction Company Delivering Excellence in Building, Renovation & Civil Works – Let's Build Together Today!</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="buttons">
                <Link to="/services" className="btn">Contact US</Link>
                <Link to="/services" className="btn">Our Services</Link>
              </div>
            </motion.div>
          </div>
          <div className="right">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <video
                className='prevent-video-controls'
                // ref={videoRef}
                width="100%"
                height="auto"
                controls
                preload="metadata"
                loop
                playsInline
                autoPlay
                muted
              >
                <source src={bgVideo} type="video/mp4" />
              </video>
              <div className="overlay"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="quality">
        <div className="quality_wrapper container">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ amount: 0.3 }}
          >

            <div className="trust">
              <div className="left">
                <MdHdrStrong className="icon" />
                <h3>Bold</h3>
                <p>When you build with us, you’re building for a lifetime.</p>
              </div>
              <div className="middle">
                <GiModernCity className="icon" />
                <h3>Modern</h3>
                <p>We don't just follow trends; we set the standard for what modern building should be.</p>
              </div>
              <div className="right">
                <VscWorkspaceTrusted className="icon" />
                <h3>Reliable</h3>
                <p>From the first shovel in the ground to the final walkthrough, we deliver professional results without the headaches.</p>
              </div>
            </div>
          </motion.div>
          <div className="bottom">
            <div className="left">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <div className="left_image">
                  <img src="/image7.jpg" alt="" />
                  <Link to='/projects' className="info">
                    <GiSpookyHouse className='icon' />
                    <small>We have <span>20+</span> projects under our belt.</small>
                    <small className='visit'>See more <MdKeyboardDoubleArrowRight className='arrow_icon' /></small>

                  </Link>
                </div>
              </motion.div>
            </div>

            <div className="right">
              <div className="heading">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <span className='head_tag'>Who We Are</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <h3>The New Standard in Construction</h3>
                </motion.div>
                {/* <h3>Trusted, Skilled & Professional Team.</h3> */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <p>
                    {truncateWords(text, 70)}
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <Link to='/about' className='read_more btn'>Read more</Link>
                </motion.div>
                {/* <Link to='/about' className='read_more btn'>Read more</Link> */}
              </div>
              <div className="image_grid">
                <motion.div
                  initial={{ opacity: 0, x: 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <img src="/image1.jpg" alt="" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >
                  <div className="down_grid">
                    <h2>Whatsapp: 0554256257</h2>
                    {/* <div className="down_grid_top"></div> */}
                    {/* <Link to='/about' className='read_more btn'>Read more</Link> */}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}

      <section id="service">
        <div className="service_wrapper container">
          <div className="top">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ amount: 0.3 }}
            >
              <span className='head_tag'>what we do</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ amount: 0.3 }}
            >
              <h2>As you Dream, we Build</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              viewport={{ amount: 0.3 }}
            >
              <p>At OMAK Heights, we build dreams into reality with precision and care.</p>
            </motion.div>
          </div>
          <div className="bottom">
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image9.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ amount: 0.3 }}
                >
                  <MdArchitecture className="icon" />
                  <h3>ARCHITECTURAL DESIGN</h3>
                  <p>Our architectural design services are tailored to meet the unique needs of each client, ensuring both aesthetic appeal and functional excellence.</p>
                </motion.div>
              </div>
            </div>
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image4.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ amount: 0.3 }}
                >

                  <SiBuildkite className="icon" />
                  <h3>STRUCTURAL DESIGN</h3>
                  <p>Our design strategies ensure the safety, durability, and stability of all our construction projects.</p>
                </motion.div>
              </div>
            </div>
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image11.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ amount: 0.3 }}
                >

                  <FaHelmetSafety className="icon" />
                  <h3>CONSTRUCTION WORKS </h3>
                  <p>All construction works are executed with precision, ensuring quality and timely delivery of all projects.</p>
                </motion.div>
              </div>
            </div>
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image12.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ amount: 0.3 }}
                >
                  <MdOutlineSupport className="icon" />
                  <h3>CONSULTATION </h3>
                  <p>We provide provide expert guidance and support for all construction projects.</p>
                </motion.div>
              </div>
            </div>
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image14.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ amount: 0.3 }}
                >
                  <SiRenovate className="icon" />
                  <h3>House Renovation</h3>
                  <p>Our house renovation services transform your existing home into a modern, comfortable living space.</p>
                </motion.div>
              </div>
            </div>
            <div className="card">
              <motion.div
                initial={{ opacity: 0, y: 90 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.3 }}
              >
                <img src="/image15.jpg" alt="" />
              </motion.div>
              <div className="content">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ amount: 0.3 }}
                >
                  <GoProjectSymlink className='icon' />
                  <h3>Project Planning</h3>
                  <p>Our project planning services ensure that all construction projects are executed efficiently and effectively.</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      <div id="projects" >
        <div className="projects_wrapper container">
          <div className="top text_center">
            <span className='head_tag'>What We Do</span>
            <h2>Our Projects</h2>
            <p></p>
          </div>
          <div className="bottom">
            <div className="top_image">
            <motion.div
              initial={{ opacity: 0}}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.9 }}
              viewport={{ amount: 0.3 }}
            >
              <img src="/house.png" alt="" />
            </motion.div >
            </div>
            <div className="image_grid">
              {/* <div className="left">
                <img src="/image8.jpg" alt="" />
              </div> */}
              <div className="left">
                <div className="down">
                  <img src="/image3.jpg" alt="" />
                  <img src="/image13.jpg" alt="" />
                </div>
                <img className='big_image'src="/image8.jpg" alt="" />
              </div>
              <div className="right">
                <img className='big_image'src="/image10.jpg" alt="" />
                <div className="down">
                  <img src="/image3.jpg" alt="" />
                  <img src="/image13.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================== */}
      <section id="faq">
        <div className=""></div>
        <div className="faq_wrapper container">
          <div className="left">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ amount: 0.3 }}
            >
              <span className='head_tag'>Got Questions?</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ amount: 0.3 }}
            >
              <h2>Frequently Asked Questions</h2>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ amount: 0.3 }}
          >
            <div className="right">
              <Accordion items={faqItems} />
            </div>
          </motion.div>
        </div>
      </section>


      {/* <Map /> */}

      <ScrollToTop />
    </>
  )
}

export default Home