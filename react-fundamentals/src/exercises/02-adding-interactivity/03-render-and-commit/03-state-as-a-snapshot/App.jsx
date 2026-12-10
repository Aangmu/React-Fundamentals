import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)

    alert(`Current count: ${count}`)
  }

  return (
    <div>
      <h1>State as a Snapshot</h1>

      <p>Count: {count}</p>

      <button onClick={handleClick}>
        Increase Count
      </button>
    </div>
  )
}

export default App