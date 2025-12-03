import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Contador con React</h1>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Aumentar</button>
    </div>
  );
}

export default App;