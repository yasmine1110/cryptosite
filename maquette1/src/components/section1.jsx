import React from 'react'
import "../App.css"
function Section1(){
    return(

<>
  <section id="Section1" className='text-white max-auto bg-[#242161] py-25 min-h-screen w-full'>
<div className='flex flex-col  sm:flex-row ' >
 <div className=' text-center'>
<h1 className='font-bold   sm:text-3xl md:text-6xl

 '>Buy? Sell & Accept <br/>cryptocurrency  <br/> With Ease</h1>
<p className='text-2xl md:text-xl mt-7 sm:text-sm'>A fast, secure, and user-friendly platform to trade Bitcoin, Ethereum, and other digital assets. Join millions embracing the future of finance.</p>
<div className=' flex space-x-6 text-center '>
<div>
<button className='shadow  px-6 py-4 bg-gradient-to-r from-fuchsia-500 to-blue-500 mt-6 hover:animate-pulse cursor-pointer'>Get started</button>
</div>
<div className=' flex p-10'>
<img src='../public/playbutton.svg'/>
<span className='mt-4  sm:text-xl md:text-2xl 

' >how it work</span>
</div>
</div>
   
    </div>
<div className='w-full max-auto w-400 '><img src='../public/banner.webp'/></div>


</div>

<div className='mt-10 flex justify-center gap-4 sm:gap-6'>
    <img src='../public/tandov.svg' />
     <img src='../public/birdseye.svg' />
      <img src='../public/break.svg' />
       <img src='../public/keddar.svg' />
        <img src='../public/shield.svg' />
         <img src='../public/tree.svg'/>
</div>











  </section>  
</>




    )

}
export default Section1