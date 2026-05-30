import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div className=' absolute top-0 left-0  h-full w-full p-5 flex flex-col  ' > 
        <h3 className='bg-white h-6 w-6 rounded-full flex items-center justify-center font-bold' >{props.id}</h3> 
        <div  className='mt-15' >
          <p className='text-xs font-semibold leading-normal text-white mt-15 mb-2'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi et labore quaerat neque consequatur dolor.
          </p>
          </div>
        <div>
          <button style={{backgroundColor:props.color}} className=' text-white rounded-full text-xs font-semibold py-1 px-4 '>{props.tag}</button>
        </div>
        
      </div>
  )
}

export default Rightcardcontent
