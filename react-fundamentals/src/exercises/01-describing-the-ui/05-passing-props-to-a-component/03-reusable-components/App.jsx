function StudentCard({ name, course, semester, university }) {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Semester: {semester}</p>
      <p>University: {university}</p>
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>Student Directory</h1>

      <StudentCard
        name="Padma"
        course="BSc IT"
        semester={4}
        university="LBEF"
      />

      <StudentCard
        name="Alex"
        course="BBA"
        semester={3}
        university="KU"
      />

      <StudentCard
        name="Sam"
        course="Computer Science"
        semester={5}
        university="TU"
      />
    </div>
  )
}

export default App