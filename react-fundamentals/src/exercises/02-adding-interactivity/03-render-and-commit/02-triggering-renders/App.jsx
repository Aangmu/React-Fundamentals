import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  console.log("App rendered")

  function handleClick() {
    setCount(count + 1)
  }

  return (
    <div>
      <h1>Triggering Re-renders</h1>

      <p>Count: {count}</p>

      <button onClick={handleClick}>
        Increase Count
      </button>
    </div>
  )
}

export default App