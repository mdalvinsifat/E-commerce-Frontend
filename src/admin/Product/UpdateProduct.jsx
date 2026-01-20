import React, { useEffect, useState } from "react";
import AdminNav from "../AdminNav";
import axios from "axios";
import { useParams } from "react-router-dom";

const UpdateProduct = () => {

const {id} = useParams()

  const [title , setTitle] = useState("")
  const [sku , setSku] = useState("")
  const [brand , setBrand] = useState("")
  const [image , setImage] = useState("")
  const [ descriptions , setDescriptions] = useState("")
  const [fabrics , setFabrics] = useState("")
  const [newPrice , setNewPrice] = useState("")
  const [oldPrice , setOldPrice] = useState("")
  const [quantity , setQuantity] = useState("")
  const [slug , setSlug] = useState("")
  const [category , setCategory] = useState("")
  const [categories , setCategories] = useState([])



  // category kaj korsii start 

  const fetchCategory = async() =>{
    try {
      
      const response = await fetch("http://127.0.0.1:8000/category/")
      const data = await response.json()
      setCategories(data)
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }




  const FetchProductApi = async() =>{
    try {
        
        const productRead = await fetch(`http://127.0.0.1:8000/product/${id}`)
        const e = await productRead.json()
    setTitle(e.title);
    setSku(e.sku);
    setBrand(e.brand);
    setDescriptions(e.descriptions);
    setFabrics(e.fabrics);
    setNewPrice(e.newPrice);
    setOldPrice(e.oldPrice);
    setQuantity(e.quantity);
    setSlug(e.slug);
    setCategory(e.category);
   setImage(null)                
    setImagePreview(e.image)  

        console.log(e)
    } catch (error) {
        console.log(error)
    }
  }
  



  useEffect(() =>{
    fetchCategory()
    FetchProductApi()

  },[])

  // category kaj korsii end 




  // product kaj start 
 const handleProduct = async (e) => {
  e.preventDefault()

  try {
    const formData = new FormData()
    formData.append("title", title)
    formData.append("sku", sku)
    formData.append("brand", brand)
    
    formData.append("descriptions", descriptions)
    formData.append("fabrics", fabrics)
    formData.append("newPrice", newPrice)
    formData.append("oldPrice", oldPrice)
    formData.append("quantity", quantity)
    formData.append("slug", slug)
    formData.append("category", category)
    

    if(image)
    {
        formData.append("image", image)
    }
      await axios.put(
     `http://127.0.0.1:8000/product/${id}/`,
      formData,
     
    )

alert("Updated successfully")
    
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
          Add New Product
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleProduct}>

          {/* Title */}
          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}

            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* SKU */}
          <input
            type="text"
            placeholder="SKU"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Brand */}
          <input
            type="text"
            placeholder="Brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Fabrics */}
          <input
            type="text"
            placeholder="Fabrics"
              value={fabrics}
            onChange={(e) => setFabrics(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* New Price */}
          <input
            type="number"
            placeholder="New Price"
               value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Old Price */}
          <input
            type="number"
            placeholder="Old Price"
               value={oldPrice}
            onChange={(e) => setOldPrice(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Quantity */}
          <input
            type="number"
            placeholder="Quantity"
              value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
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

          {/* Category */}
          <select className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" value={category} onChange={(e) => setCategory(e.target.value)}>
         
         {
          categories.map((cat) =>(
           <option key={cat.id} value={cat.id}>  {cat.name}</option>
          ))
         }
          </select>

          {/* Image */}
          <input
            type="file"
             accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          />

          {/* Description */}
          <textarea
            rows="4"
            placeholder="Product Description"
                  value={descriptions}
            onChange={(e) => setDescriptions(e.target.value)}
            className="md:col-span-2 border p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
          ></textarea>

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

export default UpdateProduct;
