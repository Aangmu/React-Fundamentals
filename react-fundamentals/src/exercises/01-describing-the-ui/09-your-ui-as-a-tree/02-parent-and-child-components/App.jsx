function Profile() {
  return (
    <div>
      <h2>Padma Aangmu Lama</h2>
      <p>BSc IT Student</p>
    </div>
  )
}

function Skills() {
  return (
    <div>
      <h3>My Skills</h3>
      <ul>
        <li>React</li>
        <li>JavaScript</li>
        <li>Python</li>
      </ul>
    </div>
  )
}

function Portfolio() {
  return (
    <section>
      <Profile />
      <Skills />
    </section>
  )
}

function App() {
  return (
    <div>
      <h1>My Portfolio</h1>
      <Portfolio />
    </div>
  )
}

export default App