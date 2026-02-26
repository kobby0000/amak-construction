import React, { useState } from 'react'
import Dropdown from '../dropdown/Dropdown'

const DropdownDemo = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const languageOptions = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    { label: 'German', value: 'de' },
    { label: 'Chinese', value: 'zh' }
  ];

  const serviceOptions = [
    { label: 'General Contracting', value: 'contracting' },
    { label: 'Renovation', value: 'renovation' },
    { label: 'Design Services', value: 'design' },
    { label: 'Construction Management', value: 'management' },
    { label: 'Consulting', value: 'consulting' }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Dropdown Component Examples</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
          Select Language
        </label>
        <Dropdown 
          options={languageOptions}
          value={selectedLanguage}
          onChange={setSelectedLanguage}
          placeholder="Choose a language"
        />
        {selectedLanguage && <p style={{ marginTop: '10px', color: '#666' }}>Selected: {selectedLanguage}</p>}
      </div>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
          Select Service
        </label>
        <Dropdown 
          options={serviceOptions}
          value={selectedService}
          onChange={setSelectedService}
          placeholder="Choose a service"
        />
        {selectedService && <p style={{ marginTop: '10px', color: '#666' }}>Selected: {selectedService}</p>}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
          Disabled Dropdown
        </label>
        <Dropdown 
          options={languageOptions}
          disabled={true}
          placeholder="This dropdown is disabled"
        />
      </div>
    </div>
  );
};

export default DropdownDemo;
