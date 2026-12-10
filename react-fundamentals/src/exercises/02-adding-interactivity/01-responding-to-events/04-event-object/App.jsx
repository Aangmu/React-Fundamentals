function App() {
  function handleClick(event) {
    console.log(event)
    console.log("Event type:", event.type)
    console.log("Clicked element:", event.target)
  }

  return (
    <div>
      <h1>Understanding Event Objects</h1>

      <button onClick={handleClick}>
        Inspect Click Event
      </button>
    </div>
  )
}

export default App