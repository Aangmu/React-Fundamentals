function App() {
  const hasNotifications = true
  const notificationCount = 5

  return (
    <div>
      <h1>My Dashboard</h1>

      {hasNotifications && (
        <p>You have {notificationCount} new notifications.</p>
      )}
    </div>
  )
}

export default App