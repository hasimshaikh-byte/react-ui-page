import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const center = (props) => {
  return (
    <div className='flex justify-center items-center    gap-5'>
      <Leftcontent/>
      <Rightcontent  users={props.users}/>
    </div>
  )
}

export default center
