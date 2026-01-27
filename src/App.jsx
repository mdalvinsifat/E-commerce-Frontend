import { Route, Routes } from "react-router-dom"
import Navber from "./Layout/Navber"
import Slider from "./Layout/Slider"
import Login from "./Layout/Login"
import Register from "./Layout/Register"
import BecomeSeller from "./components/BecomeSaller/BecomeSeller"
import HelpAndSupport from "./components/HelpAndSupport/HelpAndSupport"
import Home from "./components/Home/Home"
import AllProductGet from "./admin/Product/AllProductGet"
import CreateProduct from "./admin/Product/CreateProduct"
import UpdateProduct from "./admin/Product/UpdateProduct"
import AllCategory from "./admin/Category/AllCategory"
import CreateCategory from "./admin/Category/CreateCategory"
import UpdateCategory from "./admin/Category/UpdateCategory"
import SeeOrder from "./admin/Order/SeeOrder"
import AdminNav from "./admin/AdminNav"
import "./App.css"
import ProductDetelis from "./components/ProductDetelis/ProductDetelis"
import CartOrderDetelis from "./components/Home/CartOrderDetelis"

function App() {


  return (
    <>
  

   <Routes>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/register" element={<Register/>}></Route>
    <Route path="/saller" element={<BecomeSeller/>}></Route>
    <Route path="/support" element={<HelpAndSupport/>}></Route>
    <Route path="/order-detelis" element={<CartOrderDetelis/>}></Route>




    {/* admin Information  */}

    <Route path="/admin/product" element={<AllProductGet/>}></Route>
    <Route path="/admin/create-product" element={<CreateProduct/>}></Route>
    <Route path="/admin/update-product" element={<UpdateProduct/>}></Route>
    <Route path="/product-detelis/:id" element={<ProductDetelis/>}></Route>




    <Route path="/admin/category" element={<AllCategory/>}></Route>
    <Route path="/admin/create-category" element={<CreateCategory/>}></Route>
    <Route path="/admin/update-category" element={<UpdateCategory/>}></Route>
    <Route path="/admin/update-category" element={<UpdateCategory/>}></Route>
    <Route path="/admin/update-product/:id" element={<UpdateProduct/>}></Route>
    


      <Route path="/admin/order" element={<SeeOrder/>}></Route>
      <Route path="/admin" element={<AdminNav/>}></Route>

   </Routes>




    </>
  )
}

export default App
