import React from 'react'
import "../App.css"

function Section6(){
    return(


<section id="Section1" className='text-white max-auto bg-[#161B4B]  min-h-screen mx-[5%]'>
<h1 className='font-bold text-4xl mt-5 '>Get In Touch</h1>
<div className='border mt-5 w-full'>
<div className='flex flex-col space-x-8  mt-5 sm:flex-row'>
    <div className='flex-col  mt-5'>
        <h1>first name </h1>
        <input placeholder='john' className=' border rounded-full md:px-50 py-2'/>
    </div>
    <div className='  flex-col  mt-5'>
        <h1>last name </h1>
        <input placeholder='doe' className='border rounded-full md:px-50 py-2'/>
    </div>
    </div>
    <div className=' space-x-8  mt-5 sm:flex flex-col md:flex-row' >
    <div className='flex-col mt-5 '>
        <h1>E-mail Adresse </h1>
        <input placeholder='johndoes@example.com' className='border rounded-full md:px-50 py-2'/>
        <div className='flex-col  mt-5'>
        <h1 >message</h1>
         <input placeholder='anything ' className='border rounded-full md:px-50 py-2' />
    </div>
    </div>
    <div className='flex-col  mt-5'>
    <h1>phone number </h1>
        <input placeholder='+1234567890' className='border rounded-full  md:px-50 py-2'/>
        
        
    </div>
    </div>
    <button className='text-center  shadow cursor-pointer px-6 py-2 mt-5 mb-5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-blue-500'>submit</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="">
          <div className="flex mt-6 ">
            <span className=" rounded-full  text-3xl bg-gradient-to-r from-blue-500 to-purple-500 p-2 font-bold">
              cr
            </span>
            <h1 className="font-bold text-3xl mt-1">crypto</h1>
          </div>
          <p>
            Cryptocurrently is a type of virtual currency that uses <br />
            cryptography to secure transactions that are digitally <br />
            recordedon a distributed ledger, such as a blockchain
         
          <div className="flex space-x-2 w-8 flex">
            <img src="../public/dribble.svg" />
            <img src="../public/insta.svg" />
            <img src="../public/twitter.svg" />
            <img src="../public/youtube.svg" />
          </div>
           </p>
           </div>
          <div className="flex flex-col mt-6">
            <h1 className="font-bold text-2xl">Useful Links</h1>
            <a href="#section1" className="no-underline  hover:underline">
              Home
            </a>
            <a href="#section2" className="no-underline  hover:underline">
              Exchange
            </a>
            <a href="#section3" className="no-underline  hover:underline">
              Features
            </a>
            <a href="#section4" className="no-underline  hover:underline">
              FAQ
            </a>
            <a href="#section5" className="no-underline  hover:underline">
              Contact
            </a>
            <a href="" className="no-underline  hover:underline">
              Docs
            </a>
          </div>
          <div className="mt-6">
            <h1 className="font-bold text-2xl">Contact Us</h1>
            <div className="flex">
              <img src="../public/number.svg" />
              <p>(406)555-012</p>
            </div>
            <div className="flex">
              <img src="../public/email.svg" />
              <p>tim.jennings@example.com</p>
            </div>
            <div className="flex">
              <img src="../public/address.svg" />
              <p>Elgin st. celina , delaware 10299</p>
            </div>
          </div>
        </div>
</section>
    )}
    export default Section6