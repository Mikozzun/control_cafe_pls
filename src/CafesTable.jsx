import React, { useState, useEffect } from 'react';
import FilterCafes from './FilterCafes.jsx';

const CafesTable = () => {
  const [cafes, setCafes] = useState([]);
  const [filteredCafes, setFilteredCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCafes = async () => {
      try {
        setLoading(true);
        const response = await fetch('/cafes',
            {
                method: "GET"
            }
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(data)
        setCafes(data.cafes);
        setFilteredCafes(data.cafes);
      } catch (err) {
        setError(err.message);
        console.error('Ошибка при загрузке данных:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCafes();
  }, []);

  const handleFilterChange = (subway) => {
    console.log(subway)
    if (subway === 'All') {
      setFilteredCafes(cafes);
    } else {
      const filtered = Array.isArray(cafes) && cafes.filter(cafe => cafe.subwayCode === subway);
      setFilteredCafes(filtered);
    }
  };

  if (loading) {
    return (
      <div id="container" className="container m-3">
        <div className="cafesTable">
          <div>Загрузка данных...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="container" className="container m-3">
        <div className="cafesTable">
          <div>Ошибка при загрузке данных: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div id="container" className="container m-3">
      <div className='cafesTable'>
        <FilterCafes onFilterChange={handleFilterChange} />
        
        {filteredCafes.length === 0 ? (
          <p>Нет кафе для отображения</p>
        ) : (
          <ul className='cardsList'>
            {Array.isArray(filteredCafes) && filteredCafes.map(cafe => (
              <li key={cafe.id} className="card">
                <img 
                  src={cafe.img || "https://via.placeholder.com/150"} 
                  alt={cafe.name || 'Кафе'} 
                />
                <h2>{cafe.name || 'Название отсутствует'}</h2>
                <p>{cafe.desc || 'Описание отсутствует'}</p>
                <p>{cafe.address || 'Адрес отсутствует'}</p>
                <p>Subway: {cafe.subwayCode || 'Не указано'}</p>
                <p>{cafe.workTime || 'Время работы не указано'}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CafesTable;