function App() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      status: "Completed"
    },
    {
      id: 2,
      title: "Student Management System",
      status: "In Progress"
    },
    {
      id: 3,
      title: "Weather App",
      status: "Planned"
    }
  ]

  return (
    <div>
      <h1>My Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h2>{project.title}</h2>
          <p>Status: {project.status}</p>
        </div>
      ))}
    </div>
  )
}

export default App