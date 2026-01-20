import React, { useEffect, useState } from 'react';
import {Link} from "react-router-dom"
const ProductCard = () => {


    const [product , setProduct] = useState([])


    const FetchProduct = async() =>{
        try {
            const response = await fetch("http://127.0.0.1:8000/product/")
            const res = await response.json()
            setProduct(res)

          
        } catch (error) {
            console.log(error);
            
        }
    }


    useEffect(() =>{
        FetchProduct()
    },[])

    console.log(product);
    
    return (
        <div className='ml-80' >
            
            <h1 className=' text-2xl mt-5'> Flash Sale </h1>

            <div className='flex items-center border-b-1 w-300 p-5 bg-white'>
                <div >
                   <p className='text-orange-400'>  On Sale Now </p>
                </div>


                 <div className='ml-auto'>
                    <button className='text-2xl text-orange-400 font-bold border-1 p-4'> SHOP ALL PRODUCT </button>
                </div>

            </div>




<div className='grid grid-cols-6'>
    {
    product.map((e) => (
      <Link to={`/product-detelis/${e.id}`} >
        <div >
            <img src={e.image} alt="" srcset="" className='w-50' />
            <h1>{e.title}</h1>
            <p className='text-orange-500 text-2xl'> ৳ {e.newPrice}</p>

            <del> ৳  {e.oldPrice}</del>
        </div>
        </Link>
    ))
}


</div>


        </div>
    );
};

export default ProductCard;