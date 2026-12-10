function Student({ name, course, semester }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Semester: {semester}</p>
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>Student Profiles</h1>

      <Student
        name="Padma"
        course="BSc IT"
        semester={4}
      />

      <Student
        name="Alex"
        course="BBA"
        semester={3}
      />

      <Student
        name="Sam"
        course="Computer Science"
        semester={5}
      />
    </div>
  )
}

export default App