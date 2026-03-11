import React from 'react'
import Media from '../components/home/Media'
import Homeherotext from '../components/home/Homeherotext'
import Homebottomtext from '../components/home/Homebottomtext'
 
 

const Home = () => {
  return (
    <div > 
      <div className=' h-screen w-screen fixed'>
    <Media/>
      </div>

      <div className='h-screen w-screen overflow-hidden pb-5 relative flex justify-between flex-col'>
    <Homeherotext/>
    <Homebottomtext/>
      </div>
    </div>
  )
}

export default Home