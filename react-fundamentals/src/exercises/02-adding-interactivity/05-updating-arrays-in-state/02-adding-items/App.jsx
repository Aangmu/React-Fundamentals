import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    "Padma",
    "Alex",
    "Sam"
  ])

  function addStudent() {
    setStudents([
      ...students,
      "Taylor"
    ])
  }

  return (
    <div>
      <h1>Adding Students</h1>

      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>

      <button onClick={addStudent}>Add Student</button>
    </div>
  )
}

export default App