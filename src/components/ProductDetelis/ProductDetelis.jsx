import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../../Layout/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { decress, incress } from '../../redux/CounterSlice';
import { addtoCart } from '../../redux/CartSlice';

const ProductDetelis = () => {

    const {id} = useParams()
    const [product , setProduct] = useState([])


    const dispatch = useDispatch()
    const count = useSelector( state => state.count.value)


    const fetchApi = async() =>{
        try {
            
            const response = await fetch(`http://127.0.0.1:8000/product/${id}`)
            const res = await response.json()
            setProduct(res)
            console.log(res)
         
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() =>{
fetchApi()
    },[])
  
    const {image ,   newPrice ,oldPrice , sku, quantity, descriptions ,category, brand, title} = product
    

    var totalPrice = newPrice * count
    return (
        <Layout>
         

   <div className='flex items-center justify-center gap-10 mt-10'>

    <div>
<img src={product.image} alt="" srcset="" />
    </div>


    <div>

<h1 className='text-4xl w-200'>{title} </h1>
<h1 className='text-2xl text-blue-700 mt-5'> Stock :  {quantity}</h1>
<p className='text-2xl text-blue-700 mt-5'> Brand :  {brand}</p>

<p className='text-orange-500  text-3xl  font-bold mt-5'>  New Price : ৳ {totalPrice}</p>

<p className='mt-3 text-2xl font-bold'>Old Price :  ৳   <del>  {oldPrice}</del> </p>


<div className='flex gap-5 text-2xl mt-5'>
<p> Quntity :  </p>
<button onClick={() => dispatch(decress())}> - </button>
<input type="text"  className='w-10 border-1 text-center' value={count}/>
<button onClick={() => dispatch(incress())}> + </button>
</div>

<div className='flex gap-20 '>
    
<button className='bg-sky-600 w-70 py-2 mt-5 text-white text-xl font-bold '> Buy Now </button>
<button className='bg-orange-600 w-70 p-2 mt-5 text-white text-xl font-bold ' onClick={() => dispatch(addtoCart({
    id :  product.id, 
    title , 
    image , 
    quantity , 
    newPrice, 
    totalPrice, 
    oldPrice, 
    sku, 
    category,

}))} > Add To Cart </button>
</div>

<p className='w-200 mt-5'> {descriptions }</p>



    </div>





   </div>
        </Layout>
    );
};

export default ProductDetelis;