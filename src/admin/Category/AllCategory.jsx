import React, { useEffect, useState } from "react";
import AdminNav from "../AdminNav";
import axios from "axios";
import { Link } from "react-router-dom";

const AllCategory = () => {


  const [data, setData] = useState([])

  const FetchDataProduct = async() =>{
    
    try {

      const res = await fetch("http://127.0.0.1:8000/category/")

      const response = await res.json()
      setData(response)
     
      
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() =>{
FetchDataProduct()
  },[])
  
  return (


    <div className="grid grid-cols-8">



<div className="col-span-3">
    <AdminNav/>
</div>



  <div className="min-h-screen bg-gray-100 p-6 col-span-5">
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-3xl font-bold mb-6">
          Category ist
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>


              <tr className="bg-orange-500 text-white text-left ">
                <th className="p-3">name</th>
                <th className="p-3">image</th>
                <th className="p-3">slug</th>
              </tr>


            </thead>

            <tbody>
              {/* Demo Row */}


          

            
         {


data.map((item) =>(

        <tr className="border-b hover:bg-gray-50">

              <td className="p-3 font-semibold">{item.name}</td>



                <td className="p-3">
                  <img
                    src={item.image}
                    alt="product"
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                </td>
             
              <td className="p-3">{item.slug}</td>


    
                <td className="p-3 space-x-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm" >
              <Link to={`/admin/update-category/${item.id}`}>
                    Edit
              </Link>
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm">
                    Delete
                  </button>
                </td>
              </tr>
))
         }



            </tbody>
          </table>
        </div>

      </div>
    </div>


    </div>
  
  );
};

export default AllCategory;
