function App() {
  const firstName = "Padma"
  const lastName = "Lama"

  return (
    <div>
      <h1>{firstName + " " + lastName}</h1>

      <p>10 + 20 = {10 + 20}</p>

      <p>Is React fun? {"Yes!"}</p>
    </div>
  )
}

export default App