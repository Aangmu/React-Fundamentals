function Greeting() {
  return <h2>Hello, welcome to React!</h2>
}

function App() {
  return (
    <div>
      <h1>Pure Components</h1>
      <Greeting />
      <Greeting />
    </div>
  )
}

export default App