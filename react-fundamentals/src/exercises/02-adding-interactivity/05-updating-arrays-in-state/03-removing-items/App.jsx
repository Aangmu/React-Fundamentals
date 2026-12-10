import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    "Padma",
    "Alex",
    "Sam",
    "Taylor"
  ])

  function removeStudent(studentToRemove) {
    setStudents(
      students.filter(student => student !== studentToRemove)
    )
  }

  return (
    <div>
      <h1>Remove Students</h1>

      <ul>
        {students.map(student => (
          <li key={student}>
            {student}
            <button onClick={() => removeStudent(student)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App