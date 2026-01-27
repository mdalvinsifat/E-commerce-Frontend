import React from 'react';
import Layout from '../../Layout/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { removeCart } from '../../redux/CartSlice';

const CartOrderDetelis = () => {
    

    const cart = useSelector(state => state.cart.items)
    console.log("Cart detelis",cart)

    const dispatch = useDispatch()
    
    return (
        < Layout>
            
           {

             cart.length ===  0 ? <h1> This Cart Is Empty</h1> : <div>

                {
                    cart.map(item => <div className='border-1 p-5 w-300 m-auto mt-5' >

<div className='flex'>

                        <img src={item.image} alt="" srcset="" className='w-50' />
                        <div>
                            <p className='mt-5 text-2xl '> { item.title}</p>  
                            <p> Price :  {item.newPrice}</p>
                            quantity : {item.quantity}
                            <p> {item.totalPrice}</p>

                            <button className='bg-red-500  text-white  p-5 ml-5' onClick={() => dispatch(removeCart(item.id))} > Remove Cart </button>
                        </div>
</div>
                                     
                    </div>
                    )
                }
             </div>
           }
        </Layout>
    );
};

export default CartOrderDetelis;