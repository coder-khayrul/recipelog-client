import React from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import SingleRecipe from '../ui/SingleRecipe';
import { useLoaderData } from 'react-router';

const AllRecipe = () => {
    const allRecipes = useLoaderData();
    console.log(allRecipes)
    return (
        <section className='bg-main-light py-20'>
            <Container>
                <SectionHeader
                    title={<>Explore Our<span className="text-third"> Recipes Bucket</span>
                    </>}
                    subTitle={"All recipes"}
                ></SectionHeader>
                <div className='grid grid-cols-2 xm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        allRecipes.map(recipe => (
                            <SingleRecipe recipe={recipe}></SingleRecipe>
                        ))
                    }
                </div>
            </Container>
        </section>
    );
};

export default AllRecipe;