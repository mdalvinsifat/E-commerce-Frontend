import React from 'react';
import { Link } from 'react-router-dom';
import { LuShoppingBasket } from "react-icons/lu";
 import { IoSearchOutline } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";
import { useSelector } from 'react-redux';

const Navber = () => {

const cart = useSelector(state => state.cart.items)
    return (
        <div>

            <div className='bg-orange-600 w-full h-35'>
            
                 
                 <div className='text-white flex gap-15 justify-end mr-30'>
                       <Link to="" className='text-sm'> SAVE MORE ON APP </Link>
                     <Link to="/saller"  className='text-sm' > BECOME A SELLER</Link>
                      <Link to="/support"  className='text-sm' >HELP & SUPPORT </Link>
                      <Link to="/login"  className='text-sm' > LOGIN </Link>
                    <Link to="/register"  className='text-sm' >SIGNUP </Link>
                     <Link to=""  className='text-sm'>  ভাষা </Link>
                 </div>
        



        <div className='flex gap-15 justify-center mt-10'>
            
            <div  className='text-white text-2xl flex items-center ' >
       <LuShoppingBasket />         
   <h1>My-Commerce </h1>
     
        </div>


            <div className='flex bg-white w-120 h-12'>
<input type="text" placeholder=' Search in My-Commerce ' className='w-120'/>

<span className='ml-auto bg-orange-200  text-2xl h-12 p-3 text-orange-500' >
    <IoSearchOutline/>
</span>
            </div>



<Link to="/order-detelis">


            <div className='text-5xl text-white font-bold flex'>
<CiShoppingCart />

<p className='text-sm '>{cart.length}</p>
            </div>
            
            </Link>



        </div>
            </div>
        
        </div>
    );
};

export default Navber;