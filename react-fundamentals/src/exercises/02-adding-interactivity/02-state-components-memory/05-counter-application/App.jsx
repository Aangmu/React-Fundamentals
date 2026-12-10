import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount(count + 1)
  }

  function decreaseCount() {
    setCount(count - 1)
  }

  function resetCount() {
    setCount(0)
  }

  return (
    <div>
      <h1>My Counter App</h1>

      <h2>{count}</h2>

      <button onClick={increaseCount}>+ Increase</button>
      <button onClick={decreaseCount}>- Decrease</button>
      <button onClick={resetCount}>Reset</button>

      <p>
        {count === 0
          ? "Counter is at zero."
          : count > 0
          ? "Counter is positive."
          : "Counter is negative."}
      </p>
    </div>
  )
}

export default App