import React from 'react'

async function page({ params }) {
  const { username } = await params;
  return (
    <div>
      <h1>Profile Page </h1>
      <p>Welcome, {username}!</p>
    </div>
  )
}

export default page
