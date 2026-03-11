 import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
 import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {

     const stairParentref = useRef(null)
     const pageref = useRef(null)
     const path = useLocation().pathname 
     // used to get path route and here we are using because we want the animation to be run when we change routes and here the path is passedd like dependencies in useGSAP

  useGSAP(function(){
    const tl = gsap.timeline()

    tl.to(stairParentref.current,{
      display:'block'
    })

    tl.from('.stair',{
      height:0,
      stagger:{ // stagger means come one by one
        amount:-0.15 // how fastly and in which direction?
      }
    })

    tl.to('.stair',{
      y:'100%',
       stagger:{ // stagger means come one by one
        amount:-0.15 // how fastly and in which direction?
      }
    })

    tl.to(stairParentref,{
      display:'none'
    })

    // tl.to('.stair',{
    //   y:'0%'
    // })

    gsap.from(pageref.current,{
        opacity:0,
        delay:0.5,
        scale:1.2
    })
    
  },[path])

  return (
   <div>
     
      <div ref={stairParentref} className='fixed h-screen w-full top-0 z-20'>
       <div className='flex h-full w-full'>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
      </div>
     </div>   
      <div ref={pageref}>
        {props.children}
      </div>
   </div>
  )
}

export default Stairs