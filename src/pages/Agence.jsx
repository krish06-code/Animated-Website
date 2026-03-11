import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

const Agence = () => {

    const imageDivref = useRef(null)
    const imageref = useRef(null)
    const imageArray = ['https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
      'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
      'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
      'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
      'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
      'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
      'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
      'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6'
    ]
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(function(){
      gsap.to(imageDivref.current,{
        scrollTrigger:{
          trigger:imageDivref.current,
          // markers:true,
          start:'top 25%',
          end: 'top -100%',
          pin:true,
          pinReparent:true,
          pinSpacing:true,
          pinType: 'transform',
          anticipatePin:1,
          invalidateOnRefresh: true,
          scrub: 1,//smooth scrubbing with 1s easing
          onUpdate: (elem)=>{
            const imageIndex = Math.floor(elem.progress* imageArray.length)
            imageref.current.src = imageArray[imageIndex];
            
          }
        }
      })
    })
  return (
 <div>
    <div className="section-1">
    <div ref={imageDivref} className="absolute top-[-30vh] overflow-hidden left-[30vw] h-[20vw] rounded-4xl w-[15vw]">
      <img ref={imageref} className="object-cover" src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
    </div>
     <div className=" relative font-[font2] ">
      <div className="mt-[55vh]">
        <h1 className="text-[20vw] text-center leading-[18vw] uppercase ">
          Soixan7e <br />
          Douze
        </h1>

      </div>
      <div className="pl-[40%] mt-4 ">
        <p className="text-4xl">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
      </div>
    </div>
   </div>
   <div className="section-2">

   </div>
 </div>
  );
};

export default Agence;
