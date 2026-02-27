import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Counter() {
  const [count, setCount] = useState(2);

  return (
    <>
      <button onClick={() => setCount(count + 2)}>+</button>
      <p>{count}</p>

      <button onClick={() => setCount(count / 2)}>-</button>

    </>
  );
}

export default Counter
