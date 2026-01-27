import React, { useState } from 'react';
import Layout from './Layout';
import "./styles.css"
import { Link } from 'react-router-dom';
import axios from 'axios';


const Register = () => {

const [fullName , setFullName] = useState("")
const [image , setImage] = useState("")
const [contactNumber , setContactNumber] = useState("")
const [email , setEmail] = useState("")
const [address , setAddress] = useState("")
const [password , setPassword] = useState("")




const handleRegister = async(e) =>{

    e.preventDefault()
    

    try {
        const formdata = new FormData()

        formdata.append("email", email)
        formdata.append("password", password)
        formdata.append("address", address)
        formdata.append("contactNumber", contactNumber)
        formdata.append("image", image)
        formdata.append("fullName", fullName)
        const response = await axios.post("http://127.0.0.1:8000/auth/register/", formdata, {
           "Content-Type": "multipart/form-data",
        })

        alert("register Successfullu")
        
    } catch (error) {
        console.log(error)
    }

}

    return (
        <Layout>
      

     
     <div className="bg-register">

         <div className='bg-orange-500 w-120 h-160 rounded-xl mt-20 ml-180 my-5 text-center inline-block '>
        <h1 className='text-center text-3xl font-bold text-white mt-10 inline-block '> Register </h1>
        <br />


    
    <form onSubmit={handleRegister}>

              <input type="text" placeholder='Enter The  Full Name '  className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' value={fullName}  onChange={(e) => setFullName(e.target.value)}/>
        <br />

 <input type="text" placeholder='Enter The  Address ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' value={address}  onChange={(e) => setAddress(e.target.value)} />
        <br /> 



        <input type="email" placeholder='Enter The Email ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
          <input type="password" placeholder='Enter The Password ' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' value={password} onChange={(e) =>setPassword(e.target.value)}/>

          <br />

   
<input type="text" placeholder='Enter The Contact Number' className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' value={contactNumber} onChange={(e) => setContactNumber(e.target.value) } />

          <br />

<input type="file" onChange={(e) => setImage(e.target.files[0])} className='bg-white text-black w-80 h-10 p-5 mt-5 rounded-xl' />

          <br />


          <button type="submit" className='bg-white text-black font-bold  w-80 inline-block mt-5 p-4 text-xl'> Register </button>
      


    </form>
      
      <p className='mt-5 text-white text-xl'> Do have a account? <Link to="/login" className='text-blue-500 '>Login </Link></p>
      </div>

     </div>



        </Layout>
    );
};

export default Register;