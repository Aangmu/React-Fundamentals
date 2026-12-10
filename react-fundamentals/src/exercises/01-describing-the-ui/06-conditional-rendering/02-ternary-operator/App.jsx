function App() {
  const isLoggedIn = true

  return (
    <div>
      <h1>User Dashboard</h1>

      {isLoggedIn ? (
        <h2>Welcome back, Padma!</h2>
      ) : (
        <h2>Please log in to continue.</h2>
      )}
    </div>
  )
}

export default App