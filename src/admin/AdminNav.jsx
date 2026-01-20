import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminNav = () => {
    return (
        <div className='bg-blue-800 w-80 min-h-screen '>
            
            <h1 className='text-3xl text-white font-bold mt-5  inline-block ml-10 border-1 p-5 bg-blue-400'> Admin Navber </h1>



            <div>

                                <NavLink to="/admin/dashboard" className="text-3xl text-white ml-10 font-bold mt-10 inline-block  p-5 bg-blue-600 hover:bg-blue-900"> Dashboard </NavLink>

                <br />
                <NavLink to="/admin/product" className="text-3xl text-white ml-10 font-bold mt-10 inline-block"> Product </NavLink>
                <br />
                <NavLink to="/admin/create-product"  className="text-3xl text-white ml-10 font-bold mt-10 inline-block" > Create Product </NavLink>


                <NavLink to="/admin/category"  className="text-3xl text-white ml-10 font-bold mt-10 inline-block" > Category </NavLink>
                <br />
                <NavLink to="/admin/create-category"  className="text-3xl text-white ml-10 font-bold mt-10 inline-block" > Create Category </NavLink>
<br />

      <NavLink to="/admin/category"  className="text-3xl text-white ml-10 font-bold mt-10 inline-block"> Order </NavLink>
                



            </div>



        </div>
    );
};

export default AdminNav;