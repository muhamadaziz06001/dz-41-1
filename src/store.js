import React, { useState } from 'react';
import { useNameStore } from './store';

function App() {
  const [inputValue, setInputValue] = useState('');
  const names = useNameStore((state) => state.names);
  const addName = useNameStore((state) => state.addName);
  const clearNames = useNameStore((state) => state.clearNames);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    addName(inputValue.trim());
    setInputValue('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Список имён</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введите имя"
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 12px' }}>
          Добавить
        </button>
      </form>

      {names.length === 0 ? (
        <p>Список пуст</p>
      ) : (
        <ul>
          {names.map((name, index) => (
            <li key={index} style={{ margin: '5px 0' }}>
              {name}
            </li>
          ))}
        </ul>
      )}

      {names.length > 0 && (
        <button 
          onClick={clearNames} 
          style={{ padding: '6px 10px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Очистить список
        </button>
      )}
    </div>
  );
}

export default App;
