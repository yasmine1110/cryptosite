import React,{useState} from 'react'
  
import '../App.css'

function Header(){
    const [open ,setOpen]=useState(false);

    return(

<section className='shadow bg-[#21184F] p-8   text-white '>
<div className='flex '>
<div className='flex px-30'>
<img src="/logo.svg"/>

</div>
<button className='text-3xl cursor-pointer sm:hidden' onClick={() => setOpen(!open)}> ☰</button>
<div
  className={`${open ? "block" : "hidden"} sm:flex sm:items-center sm:gap-8 gap-4 py-4 sm:py-0 absolute sm:static w-full bg-[#21184F] sm:bg-transparent z-50`}
>

<div className='flex space-x-5 mt-4 curseur-pointer text-xl sm:flex flex-col px-20 md:flex-row '>
    <a href="#section1" className='no-underline  hover:underline'>Home</a>
    <a href="#section2" className='no-underline  hover:underline'>Exchange</a>
    <a href="#section3" className='no-underline  hover:underline'>Features</a>
    <a href="#section4" className='no-underline  hover:underline'>FAQ</a>
    <a href="#section5" className='no-underline  hover:underline'>Contact</a>
    <a href="" className='no-underline  hover:underline'>Docs</a>
</div>
<div className='px-8 md:space-x-4 sm:flex flex-col md:flex-row mt-4 sm:space-y-4'>
<div>
    <button className='hover:animate-pulse shadow cursor-pointer  p-4  bg-gradient-to-r from-fuchsia-500 to-blue-500'>Sign in</button>
    </div>
    <div>
     
     <button className='hover:animate-pulse shadow cursor-pointer p-4 bg-gradient-to-r from-fuchsia-500 to-blue-500'>Sign up</button>

</div>

</div>
</div>
</div>
</section>







    )
}
export default Header