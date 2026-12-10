function StudentCard({ name, course }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{course}</p>
    </div>
  )
}

function App() {
  const students = [
    { name: "Padma", course: "BSc IT" },
    { name: "Aarav", course: "BCA" },
    { name: "Sita", course: "BIT" }
  ]

  return (
    <div>
      <h1>Our Students</h1>

      {students.map((student) => (
        <StudentCard
          key={student.name}
          name={student.name}
          course={student.course}
        />
      ))}
    </div>
  )
}

export default App