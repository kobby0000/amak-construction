import React from 'react'
import Accordion from './Dropdown'

const AccordionDemo = () => {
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

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#fff' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#333' }}>
          Frequently Asked Questions
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '40px', color: '#666' }}>
          Find answers to common questions about our construction services
        </p>
        <Accordion items={faqItems} />
      </div>
    </div>
  );
};

export default AccordionDemo;
