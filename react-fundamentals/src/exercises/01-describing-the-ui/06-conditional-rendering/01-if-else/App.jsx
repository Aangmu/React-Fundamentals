function UserStatus({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h2>Welcome back, Padma!</h2>
  } else {
    return <h2>Please log in to continue.</h2>
  }
}

function App() {
  return (
    <div>
      <h1>User Dashboard</h1>
      <UserStatus isLoggedIn={true} />
    </div>
  )
}

export default App