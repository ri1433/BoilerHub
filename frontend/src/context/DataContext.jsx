import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/load')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load data', err);
        setError(err);
        setLoading(false);
      });
  }, []);

  const saveData = async (key, value) => {
    try {
      // Optimistically update local state
      setData(prev => ({ ...prev, [key]: value }));
      
      // Save to server
      await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
    } catch (err) {
      console.error('Failed to save data', err);
    }
  };

  return (
    <DataContext.Provider value={{ data, loading, error, saveData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
