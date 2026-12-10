const name = "Padma"
const course = "BSc (Hons) Information Technology"
const year = 2026

function App() {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
      <p>Next year: {year + 1}</p>
    </div>
  )
}

export default App