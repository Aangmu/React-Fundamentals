function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>
}

function App() {
  return (
    <div>
      <h1>Same Input, Same Output</h1>

      <Greeting name="Padma" />
      <Greeting name="Aarav" />
      <Greeting name="Sita" />
    </div>
  )
}

export default App