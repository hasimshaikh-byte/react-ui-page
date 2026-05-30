

import Rightcard from './rightcard'


const Rightcontent = (props) => {
  return   (
    <div id='right' className='h-[90vh] rounded-4xl overflow-x-auto p-3 flex flex-nowrap gap-5 w-3/4'>
      
    {props.users.map(function(elem,idx){
      return <Rightcard  key={idx} id={idx}  color ={elem.color} img={elem.img} tag={elem.tag} />
    })}
     
      
      
    </div>
  )
}

export default Rightcontent
