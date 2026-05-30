import React from 'react'
import Navbar from './navbar'
import Center from './center' 

// import Navbar from './navbar'
const Section1 = (props) => {
  return (
    <div >
      <Navbar/>
      <Center  users={props.users}/>
    </div>
  )
}

export default Section1
