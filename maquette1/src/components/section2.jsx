import React from 'react'
import "../App.css"
function Section2(){
    return(

<>
    <section id="Section1" className='text-white max-auto bg-[#161B4B]  min-h-screen  '>
    <div className='text-center'>
<h1 className='font-bold text-2xl mt-8 sm:text-3xl md:text-4xl '>How it Work</h1>
<p className='text-xl mt-7 sm:text-xl md:text-2xl' >
gettings started  with  crypto  is simple. Create an account, verify your identity,<br/> and start buiying,selling, or Accepting Digital Currencies in just A few clicks<br/>-All on A secure And intuitive platform.
</p>
</div>
<div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-7 max-w-6xl mx-auto mt-8 '>


<div className='p-20 w-full shadow text-center bg-[#0C1B44] hover:animate-bounce'>
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500'><img src='../public/icon-one.svg'/></button>
<img src='/bg-arrow.svg'/>
<h1 className='font-bold sm:text-xl md:text-2xl 

'>Create Account</h1>
<p className=' sm:text-base md:text-xl  '>Sign up with your email, set up a secure password, and verify your identity to unlock full access to the platform. Getting started takes just a few minutes.</p>
</div>
<div  className='p-20  shadow text-center bg-[#0C1B44] hover:animate-bounce' >
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500'><img src='../public/icon-two.svg'/></button>
<img src='/bg-arrow.svg'/>
<h1 className='font-bold text-xl sm:text-xl md:text-2xl

'>Add Funds</h1>
<p className='sm:text-base md:text-xl'>Deposit money using your preferred payment method — bank transfer, debit card, or crypto wallet — and get ready to explore the world of digital assets.</p>
</div>
<div  className='p-20 shadow text-center bg-[#0C1B44] hover:animate-bounce'>
<button className='rounded-full p-2 bg-gradient-to-r from-blue-500 to-purple-500'><img src='../public/icon-three.svg'/></button>
<img src='/bg-arrow.svg'/>
<h1 className='font-bold text-2xl sm:text-xl md:text-2xl 

'>Buy, Sell & Exchange</h1>
<p className='sm:text-base md:text-xl'>Easily buy or sell cryptocurrencies like Bitcoin and Ethereum, or convert between coins — all with real-time rates and low transaction fees.</p>
</div>

</div>

</section>
</>




    )

}
export default Section2