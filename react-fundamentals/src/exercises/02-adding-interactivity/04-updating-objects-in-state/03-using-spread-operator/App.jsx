import { useState } from 'react'

function App() {
  const [student, setStudent] = useState({
    name: "Padma",
    course: "BSc IT",
    semester: 4
  })

  function updateStudent() {
    setStudent({
      ...student,
      name: "Padma Aangmu"
    })
  }

  return (
    <div>
      <h1>Using the Spread Operator</h1>

      <h2>{student.name}</h2>
      <p>Course: {student.course}</p>
      <p>Semester: {student.semester}</p>

      <button onClick={updateStudent}>
        Update Name
      </button>
    </div>
  )
}

export default App