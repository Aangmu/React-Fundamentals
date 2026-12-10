import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    "Padma",
    "Alex",
    "Sam"
  ])

  function makeNamesUppercase() {
    setStudents(
      students.map(student => student.toUpperCase())
    )
  }

  return (
    <div>
      <h1>Transforming Arrays</h1>

      <ul>
        {students.map(student => (
          <li key={student}>{student}</li>
        ))}
      </ul>

      <button onClick={makeNamesUppercase}>
        Make Names Uppercase
      </button>
    </div>
  )
}

export default App