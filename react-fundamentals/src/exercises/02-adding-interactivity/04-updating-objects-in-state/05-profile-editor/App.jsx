import { useState } from 'react'

function App() {
  const [profile, setProfile] = useState({
    name: "Padma",
    course: "BSc IT",
    city: "Kathmandu"
  })

  function updateName() {
    setProfile({
      ...profile,
      name: "Padma Aangmu Lama"
    })
  }

  function updateCourse() {
    setProfile({
      ...profile,
      course: "Information Technology"
    })
  }

  function updateCity() {
    setProfile({
      ...profile,
      city: "Pokhara"
    })
  }

  return (
    <div>
      <h1>My Profile Editor</h1>

      <h2>{profile.name}</h2>
      <p>Course: {profile.course}</p>
      <p>City: {profile.city}</p>

      <button onClick={updateName}>Update Name</button>
      <button onClick={updateCourse}>Update Course</button>
      <button onClick={updateCity}>Update City</button>
    </div>
  )
}

export default App