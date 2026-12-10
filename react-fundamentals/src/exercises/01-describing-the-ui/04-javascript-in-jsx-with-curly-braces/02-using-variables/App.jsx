function App() {
  const student = {
    name: "Padma",
    course: "BSc IT",
    semester: 5,
    university: "LBEF"
  }

  return (
    <div>
      <h1>{student.name}</h1>
      <p>Course: {student.course}</p>
      <p>Semester: {student.semester}</p>
      <p>University: {student.university}</p>
    </div>
  )
}

export default App