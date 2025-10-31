import React from 'react'
import "../App.css"

function Section5(){
    return(

<>
<section id="Section1" className='text-white max-auto bg-[#161B4B]  min-h-screen'>
    <div className='text-center '>
<h1 className='font-bold text-4xl mt-5 '>Frequently Asked Questions</h1>
<p className='text-xl mt-7' >
Have questions about trading  , security ,or how our platform works? Find clear<br/>answers to the most common inquiries to get started with confidence.
</p>
</div>
<div className='flex flex-col sm:flex-row'>
<div className="max-w-md mx-auto mt-10 space-y-4">
<details className="group bg-[#0C1B44]  p-4 rounded-lg shadow-md">
<summary className='flex justify-between items-center cursor-pointer font-semibold'> 1.What is cryptocurrently<span className="transition-transform group-open:rotate-180">▼</span></summary>
Cryptocurrency is a digital or virtual currency secured by cryptography, making it nearly impossible to counterfeit or double-spend. It operates on decentralized networks called blockchains, allowing peer-to-peer transactions without intermediaries.</details>

<details className="group bg-[#0C1B44] p-4 rounded-lg shadow-md">
<summary className='flex justify-between items-center cursor-pointer font-semibold'>2.can cryptocurrently be converted to cash <span  className="transition-transform group-open:rotate-180">▼</span></summary>
 Yes, cryptocurrencies can be converted to cash through exchanges, peer-to-peer platforms, or crypto ATMs. Many platforms allow you to sell your crypto and withdraw funds directly to your bank account.</details>
<details className="group bg-[#0C1B44] p-4 rounded-lg shadow-md" >
<summary className='flex justify-between items-center cursor-pointer font-semibold'>3.how long should you hold cryptocurrently <span className="transition-transform group-open:rotate-180" >▼</span></summary>
The holding period depends on your investment goals. Some traders prefer short-term trading to capitalize on price volatility, while others hold long-term, believing in the asset’s future value growth. Always assess your risk tolerance before deciding. </details>
</div>
<div>
    <img src='/faq.svg'/>
</div>
</div>


</section>
</>
    )}
    export default Section5
