import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Padma", passed: false },
    { id: 2, name: "Alex", passed: false },
    { id: 3, name: "Sam", passed: true }
  ])

  function markAsPassed(studentId) {
    setStudents(
      students.map(student =>
        student.id === studentId
          ? { ...student, passed: true }
          : student
      )
    )
  }

  return (
    <div>
      <h1>Student Results</h1>

      {students.map(student => (
        <div key={student.id}>
          <p>
            {student.name} - {student.passed ? "Passed" : "Not Passed"}
          </p>

          {!student.passed && (
            <button onClick={() => markAsPassed(student.id)}>
              Mark as Passed
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export default App