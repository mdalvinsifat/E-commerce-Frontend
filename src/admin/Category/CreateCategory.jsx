import React, {  useState } from "react";
import AdminNav from "../AdminNav";
import axios from "axios";

const CreateCategory = () => {


  const [name , setName] = useState("")

  const [image , setImage] = useState("")


  const [slug , setSlug] = useState("")





  // product kaj start 
 const handleProduct = async (e) => {
  e.preventDefault()

  try {
    const formData = new FormData()
    formData.append("name", name)
    formData.append("image", image)
    formData.append("slug", slug)


    await axios.post(
      "http://127.0.0.1:8000/category/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    )

    alert("Product Successfully Added ✅")
  } catch (error) {
    console.log(error.response.data)
  }
}


  // product kaj end 


  
  return (
 

    <div className="grid grid-cols-8">

<div className="col-span-3">
    <AdminNav/>
</div>




     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 col-span-5">
      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-lg">
        
        <h2 className="text-3xl font-bold text-center mb-8">
          Add New Category
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleProduct}>

         {/* Name */}
          <input
            type="text"
            placeholder="Name"
                   value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />





          {/* Slug */}
          <input
            type="text"
            placeholder="Slug"
                   value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

       

          {/* Image */}
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Description */}
        

          {/* Button */}
          <button
            type="submit"
            className="md:col-span-2 bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Save Product
          </button>

        </form>
      </div>
    </div>

    </div>
  );
};

export default CreateCategory;
