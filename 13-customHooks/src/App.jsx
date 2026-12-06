import React from 'react';
import UseCounter from './components/UseCounter/UseCounter'


function App() {
  const {count, increment, decrement} = UseCounter();

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}

export default App