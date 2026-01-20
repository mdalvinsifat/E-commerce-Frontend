import React from 'react';
import Layout from './Layout';
import "./styles.css"
import { Link } from 'react-router-dom';


const Login = () => {
    return (
        <Layout>
      

     
     <div className="bg-images">




         <div className='bg-orange-500 w-120 h-100 rounded-xl mt-60 ml-180 my-5 text-center inline-block '>
        <h1 className='text-center text-3xl font-bold text-white mt-10 inline-block '> Login </h1>
        <br />
        <input type="email" placeholder='Enter The Email ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />
        <br />
          <input type="password" placeholder='Enter The Password ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />

          <a href="" className='bg-white text-black font-bold  w-80 inline-block mt-5 p-4 text-xl'> Login </a>
      
      
      <p className='mt-5 text-white text-xl'> Don't have an account? <Link to="/Register" className='text-blue-500 '> Sign up </Link></p>
      </div>

     </div>



        </Layout>
    );
};

export default Login;