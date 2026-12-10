function App() {
  const fruits = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Mango" },
    { id: 4, name: "Orange" }
  ]

  return (
    <div>
      <h1>My Favourite Fruits</h1>

      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            {fruit.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App