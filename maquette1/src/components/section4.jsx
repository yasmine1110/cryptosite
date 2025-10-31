// import { useEffect,  } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);


import "../App.css"

function Section4(){
//   useEffect(()=>{
   

//     const elements = document.querySelectorAll(
//       "section, div, img, h1, h2, h3, h4, h5, p, span, button, li"
//     );

//     elements.forEach((el) => {
//      gsap.fromTo(
//   el,
//   { opacity: 0, y: 50 },
//   {
//     opacity: 1.8,
//     y: 0,
//     duration: 1.2,
//     ease: "power2.out",
//     scrollTrigger: {
//       trigger: el,
//       start: "top 113%",
//       toggleActions: "play none none reverse",
//     },
  

//       });
//  });
// },[]);
    return(

<>
<section id="Section3" className=' max-auto bg-gradient-to-r from-[#0B1536] to-[#35266B] py-25 min-h-screen'>
<div className='text-center text-white'>
<h1 className=' text-[#BD24DF]'>FEATURE</h1>
<h1 className=' text-5xl text-white font-bold'>The Most Trusted Platform <br/>for Digital Currency</h1>
<p className='mt-4 text-xl text-white'>Discover powerful tools designed to help you securely buy, sell, and manage <br/> your crypto assets — trusted by traders, investors, and businesses worldwide.</p>
</div>



<div className='grid grid-cols-1 md:grid-cols-3 gap-7  px-10 mt-8 text-white'>
<div className='p-20 shadow   bg-[#0C1B44] items-center rounded-lg '>
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500 mt-4'><img src='../public/featureOne.svg'/></button>

<h1 className='font-bold text-xl mt-4'>Secure Storage</h1>
<p className='mt-4'>Your crypto is protected with advanced encryption and offline cold wallets, ensuring top-tier security and privacy.</p>
</div>
<div  className='p-20  shadow  bg-[#0C1B44]  mt-4' >
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500 mt-4'><img src='../public/featureTwo.svg'/></button>

<h1 className='font-bold text-xl mt-4'>Free to Use</h1>
<p className='mt-4'>Enjoy powerful portfolio tracking, live analytics, and account management tools — all without any hidden fees.</p>
</div>
<div  className='p-20 shadow bg-[#0C1B44] '>
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500 mt-4'><img src='../public/featureThree.svg'/></button>

<h1 className='font-bold text-xl mt-4'>Real-Time Price Data</h1>
<p className='mt-4'>Get live crypto prices, market updates, and real-time data from top global exchanges — all in one place, 24/7.

</p>
</div>

<div className=' '>
<div className='relative'>
<img src='/arrow-bg.png' className=''/>
</div>
  <div className='text-center text-white absolute'>

<h1 className=' text-5xl  font-bold'>A Simple, Secure Way to Buy and Sell Cryptocurrency</h1>
<p className='mt-4 text-xl text-white'>Buy, sell, and manage digital assets with confidence on a platform built for  <br/> speed, security, and simplicity — whether you're a beginner or a seasoned <br/> trader.</p>

  <button  className=' mt-4 hover:animate-pulse shadow cursor-pointer px-6 bg-gradient-to-r from-fuchsia-500 to-blue-500 font-bold'>Connect Wallet</button>
</div>
</div>

</div>
<div className=' text-white mt-60 flex flex-col sm:flex-row'>
<div>
  <img src='/macbook.webp'/>
</div>
<div>
 <h1 className=' text-5xl  font-bold mt-5'>Trade Anytime,<br/> Anywhere</h1>
 <p className='mt-10 text-xl'>Acess your crypto portfolio on the go with our secure, mobike-friendly<br/> platform. Whether you're at home or on the move, you can buy, sell, and <br/> manage assets 24/7 - no limits, no downtime.</p>
 <div className='mt-10 flex space-x-10 gap-4 '>
  <img src='/mac.svg' className=''/>
     <img src='/appstore.svg' />
      <img src='/windows.svg'/>
       <img src='/android.svg' />

 </div>
</div>



</div>

</section>
</>
    )}
    export default Section4
