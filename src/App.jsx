import React, { useEffect, useState } from 'react';

const App = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handle = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(handle);
  }, [query]);

  useEffect(() => {
    async function fetchRes(searchTerm) {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
        );
        const data = await res.json();
        setResults(data.meals || []);
      } catch (err) {
        console.log('Error: ', err);
      } finally {
        setLoading(false);
      }
    }

    fetchRes(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <div>
      <h2>Search Meal</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      <ul>
        {results.length === 0 && !loading && <p>No food found</p>}

        {results.map((meal) => (
          <li key={meal.idMeal}>
            <span>{meal.strMeal}</span>
            <img src={meal.strMealThumb} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
