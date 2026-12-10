import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function increaseThreeTimes() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }

  function increaseUsingUpdater() {
    setCount(previousCount => previousCount + 1)
    setCount(previousCount => previousCount + 1)
    setCount(previousCount => previousCount + 1)
  }

  return (
    <div>
      <h1>Queueing State Updates</h1>

      <h2>Count: {count}</h2>

      <button onClick={increaseThreeTimes}>
        Increase Three Times
      </button>

      <button onClick={increaseUsingUpdater}>
        Increase Using Updater
      </button>
    </div>
  )
}

export default App