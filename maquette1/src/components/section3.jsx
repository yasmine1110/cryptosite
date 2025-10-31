import React from 'react'
import "../App.css"

function Section3(){
    return(

<>
<section id="Section2" className='text-white  min-h-screen text-center justify-center mx-[10%] vh-200'>
<div className='bg-[#132259]  shadow-xl'>
<h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl

()
'>Market Trend Live Stream</h1>
<table className=' w-full border '>
<thead>
    <tr className='bg-[#091945] '>
    
        <th className='px-6 py-4 text-center'>#</th>
        <th className='px-6 py-4 '>NAME</th>
        <th className='px-6 py-4 '>price</th>
        <th className='px-6 py-4 '>CHANGE 24H</th>
        <th className='px-6 py-4 '>MARKET CAP</th>
        <th className='px-6 py-4 '>ACTION</th>

    </tr>
    </thead>
    <tbody>
    <tr className=' '>
        <td className='px-6 py-4 '>1</td>
        <td className='px-6 py-4 flex'><img src='/bitcoin.svg'/><span>Bitcoin( BTC)</span></td>
        <td className='px-6 py-4 '>$16,458.23</td>
        <td className='px-6 py-4 '>3.96%</td>
        <td className='px-6 py-4 '>$16,828.25</td>
        <td className='px-6 py-4 '>Buy</td>

    </tr>
    <tr className=' '>
        <td className='px-6 py-4 '>2</td>
        <td className='px-6 py-4 flex'><img src='/cryptoone.svg'/><span>Bitcoin( BTC)</span></td>
        <td className='px-6 py-4 '>$16,458.23</td>
        <td className='px-6 py-4 '>3.96%</td>
        <td className='px-6 py-4 '>$16,828.25</td>
        <td className='px-6 py-4 '>Buy</td>

    </tr>
<tr className=''>
        <td className='px-6 py-4 '>3</td>
        <td className='px-6 py-4 flex'><img src='/cryptothree.svg'/><span>Bitcoin( BTC)</span></td>
        <td className='px-6 py-4 '>$16,458.23</td>
        <td className='px-6 py-4 '>-3.96%</td>
        <td className='px-6 py-4 '>$16,828.25</td>
        <td className='px-6 py-4 '>sell</td>

    </tr>
    <tr className=''>
        <td className='px-6 py-4 '>4</td>
        <td className='px-6 py-4 flex' ><img src='/cryptotwo.svg'/><span>Bitcoin( BTC)</span></td>
        <td className='px-6 py-4 ' >$16,458.23</td>
        <td className='px-6 py-4 '>-3.96%</td>
        <td className='px-6 py-4 '>$16,828.25</td>
        <td className='px-6 py-4 '>sell</td>

    </tr>
    </tbody>
</table>

</div>
<img src='/Untitled.svg'/>

</section>
</>
    )}
    export default Section3
