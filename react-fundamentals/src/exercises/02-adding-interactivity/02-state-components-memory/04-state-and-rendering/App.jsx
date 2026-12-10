import { useState } from 'react'

function App() {
  const [isVisible, setIsVisible] = useState(true)

  function toggleMessage() {
    setIsVisible(!isVisible)
  }

  return (
    <div>
      <h1>State and Rendering</h1>

      <button onClick={toggleMessage}>
        {isVisible ? "Hide Message" : "Show Message"}
      </button>

      {isVisible && (
        <p>Hello! React updates the UI when state changes.</p>
      )}
    </div>
  )
}

export default App