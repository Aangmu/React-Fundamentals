function App() {
  let count = 0

  function handleClick() {
    count = count + 1
    console.log("Count:", count)
  }

  return (
    <div>
      <h1>Understanding State</h1>

      <p>Count: {count}</p>

      <button onClick={handleClick}>
        Increase Count
      </button>
    </div>
  )
}

export default App