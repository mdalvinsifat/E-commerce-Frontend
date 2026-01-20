import React from 'react';
import { FaRegStar } from "react-icons/fa";
 
const Card = () => {
    return (
        <div className='bg '>
           
           <h1 className='text-end'> Downnload The App</h1>


           <div className='card'>


<div className='flex text-white items-center ml-5 mt-4'>
    <FaRegStar />
    <p className='text-xs'> 4.8 Rated </p>
</div>




<h1 className='text-center text-white  font-bold mt-4'> Download App </h1>
 
<div className='flex justify-center mt-5 gap-5 '>
    <img src="http://img.lazcdn.com/g/tps/imgextra/i2/O1CN01n3PMa828kJZVuCbPp_!!6000000007970-2-tps-72-72.png_150x150q80.png_.avif" alt="" className='w-7 h-7' />

<h1 className='font-extrabold text-white text-xs'>Free <br /> Delivery </h1>
</div>




<div className='flex gap-5 justify-center mt-5'>
    <img src="https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01J03SMW1lebTE7xkaN_!!6000000004844-2-tps-72-72.png_150x150q80.png_.avif" alt=""   className='w-7 h-7' />

<h1 className='font-extrabold text-white text-xs'>Limited  <br /> Time</h1>
</div>


           </div>
        



        <div className='flex items-center '>

<div>
<img src="https://img.drz.lazcdn.com/g/tps/imgextra/i1/O1CN01EJwZkh1TCWAEThhF0_!!6000000002346-0-tps-150-150.jpg_360x360q80.jpg_.avif" alt="" srcset="" className='w-25' />
</div>


<div >
    <img src="https://img.lazcdn.com/g/tps/imgextra/i4/O1CN01uAl8kB1wEv2DNjdhB_!!6000000006277-2-tps-125-36.png" alt="" srcset="" className='mt-5 w-20'/>
    <img src="https://img.lazcdn.com/g/tps/imgextra/i1/O1CN01QJGFfc1S0mKngu4rQ_!!6000000002185-2-tps-125-36.png " alt="" srcset="" className='mt-5 w-20'/>
</div>
        </div>
        
        <p> Download The app Now ! </p>
        </div>
    );
};

export default Card;