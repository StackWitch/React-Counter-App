import { useState } from 'react';
import './App.css'; 

function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="counter-container">
      <h1 className="counter-display">{count}</h1>
      <div className="button-group">
        <button className="btn increment" onClick={handleIncrement}>+1</button>
        <button className="btn decrement" onClick={handleDecrement}>-1</button>
        <button className="btn reset" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main className="app">
      <h2 className="title">✨ Awesome Amazing Counter ✨</h2>
      <Counter />
    </main>
  );
}
