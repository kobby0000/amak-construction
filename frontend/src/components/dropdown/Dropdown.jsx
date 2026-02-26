import React, { useState } from 'react'
import "./Dropdown.css";
import { motion, AnimatePresence } from 'framer-motion';
import { IoChevronDown } from 'react-icons/io5';

const Accordion = ({ items = [] }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleAccordion = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="accordion_container">
      {items.map((item, index) => (
        <div key={index} className="accordion_item">
          <motion.button
            onClick={() => toggleAccordion(index)}
            className={`accordion_header ${expandedIndex === index ? 'active' : ''}`}
            whileHover={{ backgroundColor: '#f0f5ff' }}
          >
            <span className="accordion_title">{item.title}</span>
            <motion.div
              animate={{ rotate: expandedIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="accordion_icon"
            >
              <IoChevronDown />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {expandedIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="accordion_content_wrapper"
              >
                <div className="accordion_content">
                  {typeof item.content === 'string' ? (
                    <p>{item.content}</p>
                  ) : (
                    item.content
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
