function StudentProfile({ name, course }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
    </div>
  )
}

function App() {
  const student = {
    name: "Padma",
    course: "BSc IT"
  }

  return (
    <div>
      <h1>Student Profiles</h1>

      <StudentProfile
        name={student.name}
        course={student.course}
      />

      <StudentProfile
        name="Aarav"
        course="BCA"
      />
    </div>
  )
}

export default App