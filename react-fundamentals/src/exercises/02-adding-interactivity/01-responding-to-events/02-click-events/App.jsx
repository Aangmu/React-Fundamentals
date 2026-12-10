function App() {
  function showMessage() {
    alert("Welcome to my React practice!")
  }

  function sayGoodbye() {
    alert("See you again!")
  }

  return (
    <div>
      <h1>Handling Click Events</h1>

      <button onClick={showMessage}>
        Say Hello
      </button>

      <button onClick={sayGoodbye}>
        Say Goodbye
      </button>
    </div>
  )
}

export default App