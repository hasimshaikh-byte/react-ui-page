import React from 'react'
import Section2 from './components/section 2/section2'
import Section1 from './components/section1/section1'
import Navbar from './components/section1/navbar'
const App = () => {
  const users =[
    {img:"https://img.freepik.com/premium-photo/corporate-men-portrait-photography-with-office-background_526502-297.jpg",
      tag:"satisfied",
      intro:"",
      color:'lightgreen'

    },
    {
      img:"https://tse2.mm.bing.net/th/id/OIP.rAd0lCHiSRB7hYUlx2xhywAAAA?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3",
      tag:"Underbanked",
      intro:"",
       color:'pink'

    },
    {
      img:"https://img.freepik.com/premium-photo/skyscraper-view-city-leader-window-frame_965238-4184.jpg",
      tag:"Underserved",
      intro:"",
       color:'lightseagreen'

    },
    {
      img:"https://img.freepik.com/premium-photo/beautiful-indian-man-is-working-office-by-laptop_146671-99801.jpg"
      ,tag:"Underroled",
      intro:"",
       color:'orange'
      
    },
    {
      img:'https://static.vecteezy.com/system/resources/thumbnails/022/063/111/small_2x/office-worker-at-the-desk-with-glasses-work-technologies-photo.jpg'
      ,
      tag:'Average',
      intro:'',
       color:'brown'

    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
      {/* <Navbar/> */}

    </div>
  )
}

export default App
