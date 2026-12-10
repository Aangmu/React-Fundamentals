function Header() {
  console.log("Header rendered")

  return <h2>My React Application</h2>
}

function App() {
  console.log("App rendered")

  return (
    <div>
      <h1>Understanding Rendering</h1>
      <Header />
      <p>Learning how React displays components.</p>
    </div>
  )
}

export default App