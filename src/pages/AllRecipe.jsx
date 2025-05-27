import React, { useEffect, useState } from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import SingleRecipe from '../ui/SingleRecipe';
import { useLoaderData } from 'react-router';

const AllRecipe = () => {
    const [recipes, setRecipes] = useState([]);
    const allRecipes = useLoaderData();
    useEffect(() => {
        setRecipes(allRecipes)
    }, [allRecipes])


    const handleFilterByCuisine = (e) => {
      
        const cuisineData = e.target.value
        console.log(cuisineData);
        if (cuisineData === "all") {
            setRecipes(allRecipes)
        }else{
            const filterRecipes = allRecipes.filter(recipe => recipe.cuisineType === cuisineData)
        setRecipes(filterRecipes)
        }
        
    }
    return (
        <section className='bg-main-light py-20'>
            <Container>
                <SectionHeader
                    title={<>Explore Our<span className="text-third"> Recipes Bucket</span>
                    </>}
                    subTitle={"All recipes"}
                ></SectionHeader>
                <div className='mb-8'>
                    <div className='w-full md:w-1/2'>
                        <label className="block text-third">Cuisine Type</label>
                        <select name="cuisineType" defaultValue="all" onChange={handleFilterByCuisine} className='w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700'>
                            <option value="all">All</option>
                            <option value="Italian">Italian</option>
                            <option value="Indian">Indian</option>
                            <option value="Chinese">Chinese</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                </div>
                <div className='grid grid-cols-2 xm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 lg:gap-10'>
                    {
                        recipes.map(recipe => (
                            <SingleRecipe key={recipe._id} recipe={recipe}></SingleRecipe>
                        ))
                    }
                </div>
            </Container>
        </section>
    );
};

export default AllRecipe;