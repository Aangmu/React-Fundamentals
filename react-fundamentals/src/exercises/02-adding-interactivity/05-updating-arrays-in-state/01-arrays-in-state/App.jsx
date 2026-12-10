import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    "Padma",
    "Alex",
    "Sam"
  ])

  return (
    <div>
      <h1>Students List</h1>

      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>
  )
}

export default App