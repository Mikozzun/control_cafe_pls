import React, { useState, useEffect } from 'react';

const subwayOptions = [
  {
    name: "Арбатская",
    code: "Arbat",
  },
  {
    name: "Александровский сад",
    code: "Alexanders Garden",
  },
  {
    name: "Московская",
    code: "Moscow",
  },
  {
    name: "Парк Культуры",
    code: "Culture",
  },
  {
    name: "Театральная",
    code: "Theater",
  },
];

const FilterCafes = ({ onFilterChange }) => {
  const [selectedSubway, setSelectedSubway] = useState('All');

  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedSubway(value);
    
    if (onFilterChange) {
      onFilterChange(value);
    }
  };

  return (
    <div className="controls">
      <select 
        name="subway" 
        id="subway"
        value={selectedSubway}
        onChange={handleChange}
      >
        <option value="All">Все</option>
        {subwayOptions.map(station => (
          <option key={station.code} value={station.code}>
            {station.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterCafes;