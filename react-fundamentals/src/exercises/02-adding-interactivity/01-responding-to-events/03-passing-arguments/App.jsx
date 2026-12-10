function App() {
  function handleGreeting(name) {
    alert(`Hello, ${name}!`)
  }

  return (
    <div>
      <h1>Passing Arguments</h1>

      <button onClick={() => handleGreeting("Padma")}>
        Greet Padma
      </button>

      <button onClick={() => handleGreeting("Aarav")}>
        Greet Aarav
      </button>
    </div>
  )
}

export default App