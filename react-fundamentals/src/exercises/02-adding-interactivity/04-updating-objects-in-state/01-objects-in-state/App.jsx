import { useState } from 'react'

function App() {
  const [student, setStudent] = useState({
    name: "Padma",
    course: "BSc IT",
    semester: 4
  })

  return (
    <div>
      <h1>Objects in State</h1>

      <h2>{student.name}</h2>
      <p>Course: {student.course}</p>
      <p>Semester: {student.semester}</p>
    </div>
  )
}

export default App