import React from 'react';
import Slider from "../../Layout/Slider"
import Layout from '../../Layout/Layout';
import ProductCard from './ProductCard';
import CategoryCard from './CategoryCard';
const Home = () => {
    return (
        <Layout>
            <Slider/>
            <ProductCard/>
            <CategoryCard/>
        </Layout>
    );
};

export default Home;