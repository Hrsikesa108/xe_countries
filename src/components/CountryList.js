import React, { useState, useEffect } from 'react';

const CountryList = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://xcountries-backend.labs.crio.do/all');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error('Error fetching data: ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
      gap: '20px', 
      padding: '20px' 
    }}>
      {countries.map((country) => (
        <div 
          key={country.alpha2Code || country.name} 
          style={{ 
            textAlign: 'center', 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '10px' 
          }}
        >
          <img 
            src={country.flag} 
            alt={`Flag of ${country.name}`}
            style={{ 
              width: '100%', 
              height: '100px', 
              objectFit: 'cover', 
              borderRadius: '4px' 
            }}
          />
          <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
            {country.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CountryList;
