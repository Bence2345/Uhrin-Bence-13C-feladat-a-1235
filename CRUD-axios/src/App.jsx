import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1 className="label">Kattintások száma: {count}</h1>

      <button className="counter-btn" onClick={() => setCount(count + 1)}>
        GOMB
      </button>
    </div>
  );
}

export default App;
