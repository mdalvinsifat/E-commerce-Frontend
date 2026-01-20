import React from 'react';
import Layout from './Layout';
import "./styles.css"
import { Link } from 'react-router-dom';


const Register = () => {
    return (
        <Layout>
      

     
     <div className="bg-register">

         <div className='bg-orange-500 w-120 h-160 rounded-xl mt-20 ml-180 my-5 text-center inline-block '>
        <h1 className='text-center text-3xl font-bold text-white mt-10 inline-block '> Register </h1>
        <br />


          <input type="text" placeholder='Enter The  Full Name ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />
        <br />

 <input type="text" placeholder='Enter The  Address ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />
        <br /> 



        <input type="email" placeholder='Enter The Email ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />
        <br />
          <input type="password" placeholder='Enter The Password ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />

          <input type="password" placeholder='Enter The Confirm Password ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />

<input type="text" placeholder='Enter The Contact Number' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />

<input type="file" placeholder='Enter The Contact Number' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />


          <a href="" className='bg-white text-black font-bold  w-80 inline-block mt-5 p-4 text-xl'> Register </a>
      
      
      <p className='mt-5 text-white text-xl'> Do have a account? <Link to="/login" className='text-blue-500 '>Login </Link></p>
      </div>

     </div>



        </Layout>
    );
};

export default Register;