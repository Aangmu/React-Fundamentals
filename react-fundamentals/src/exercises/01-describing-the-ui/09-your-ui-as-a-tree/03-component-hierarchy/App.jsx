function Navbar() {
  return <nav>My Portfolio | Home | About | Contact</nav>
}

function ProjectCard({ title, description }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

function Projects() {
  return (
    <section>
      <h2>My Projects</h2>

      <ProjectCard
        title="Portfolio Website"
        description="A personal website built with React."
      />

      <ProjectCard
        title="Student Management System"
        description="A system to manage student records."
      />
    </section>
  )
}

function Main() {
  return (
    <main>
      <h1>Welcome to My Portfolio</h1>
      <Projects />
    </main>
  )
}

function Footer() {
  return <footer>© 2026 Padma</footer>
}

function App() {
  return (
    <div>
      <Navbar />
      <Main />
      <Footer />
    </div>
  )
}

export default App