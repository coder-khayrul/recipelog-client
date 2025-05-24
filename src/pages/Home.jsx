import React from 'react';
import Hero from '../components/Hero';
import TopRecipe from '../components/TopRecipe';
import { useLoaderData } from 'react-router';

const Home = () => {
    const recipesData = useLoaderData()
    return (
        <>
            <Hero></Hero>
            <TopRecipe recipesData={recipesData}></TopRecipe>
        </>
    );
};

export default Home;