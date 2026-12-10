function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git"
  ]

  return (
    <div>
      <h1>My Technical Skills</h1>

      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

export default App