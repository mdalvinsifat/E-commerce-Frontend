import React, { useEffect, useState } from 'react';

const CategoryCard = () => {

    const [category, setCategory] = useState([])

    const fetchProduct = async() =>{
        try {
            const fetchProduct = await fetch("http://127.0.0.1:8000/category/")
            const res = await fetchProduct.json()
            setCategory(res)
            console.log(res);
            

        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(()=>{
        fetchProduct()
    },[])
    return (
        <div>
            
        </div>
    );
};

export default CategoryCard;