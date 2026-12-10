import { useState } from 'react'

function App() {
  const [student, setStudent] = useState({
    name: "Padma",
    course: "BSc IT",
    address: {
      city: "Kathmandu",
      country: "Nepal"
    }
  })

  function updateCity() {
    setStudent({
      ...student,
      address: {
        ...student.address,
        city: "Pokhara"
      }
    })
  }

  return (
    <div>
      <h1>Updating Nested Objects</h1>

      <h2>{student.name}</h2>
      <p>Course: {student.course}</p>
      <p>City: {student.address.city}</p>
      <p>Country: {student.address.country}</p>

      <button onClick={updateCity}>
        Update City
      </button>
    </div>
  )
}

export default App