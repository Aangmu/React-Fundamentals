function Student(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Course: {props.course}</p>
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>Student Profiles</h1>
      <Student name="Padma" course="BSc IT" />
    </div>
  )
}

export default App