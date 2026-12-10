function StudentDashboard({ isLoggedIn, hasAssignments }) {
  if (!isLoggedIn) {
    return <h2>Please log in to access your dashboard.</h2>
  }

  return (
    <div>
      <h1>Welcome to your Dashboard!</h1>

      {hasAssignments ? (
        <p>You have pending assignments.</p>
      ) : (
        <p>You're all caught up. No pending assignments!</p>
      )}
    </div>
  )
}

function App() {
  return (
    <div>
      <StudentDashboard
        isLoggedIn={true}
        hasAssignments={true}
      />
    </div>
  )
}

export default App