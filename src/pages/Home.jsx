import React from 'react';
import Hero from '../components/Hero';
import TopRecipe from '../components/TopRecipe';
import { useLoaderData } from 'react-router';
import Team from '../components/Team';
import HighlightsSlider from '../components/HighlightsSlider';
import Featues from '../components/Featues';

const Home = () => {
    const recipesData = useLoaderData()
    return (
        <>
            <Hero></Hero>
            <HighlightsSlider></HighlightsSlider>
            <TopRecipe recipesData={recipesData}></TopRecipe>
            <Featues></Featues>
            <Team></Team>
        </>
    );
};

export default Home;