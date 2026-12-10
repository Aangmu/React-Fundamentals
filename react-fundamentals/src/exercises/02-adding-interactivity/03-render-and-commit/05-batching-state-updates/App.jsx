import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("Padma")

  console.log("Component rendered")

  function handleClick() {
    setCount(count + 1)
    setName("Aangmu")
  }

  return (
    <div>
      <h1>Batching State Updates</h1>

      <h2>Hello, {name}!</h2>
      <p>Count: {count}</p>

      <button onClick={handleClick}>
        Update Both
      </button>
    </div>
  )
}

export default App