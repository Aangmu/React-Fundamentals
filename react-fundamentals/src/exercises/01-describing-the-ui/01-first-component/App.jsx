function Profile() {
  return (
    <div>
      <h2>Padma Aangmu Lama</h2>
      <p>IT Student</p>
    </div>
  )
}

function Gallery() {
  return (
    <section>
      <h1>My Profile Gallery</h1>
      <Profile />
      <Profile />
    </section>
  )
}

function FirstComponent() {
  return (
    <div>
      <Gallery />
    </div>
  )
}

export default FirstComponent