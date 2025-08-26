import React from 'react'

const Home = () => {

  const storedUser = JSON.parse(localStorage.getItem("userData")) || null;
  // console.log(storedUser)

  // console.log("USername",storedUser?.username)
  // console.log("ROle",storedUser?.role)

  return (
    <div>Home</div>
  )
}

export default Home