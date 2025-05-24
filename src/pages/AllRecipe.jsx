import React from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import SingleRecipe from '../ui/SingleRecipe';
import { useLoaderData } from 'react-router';

const AllRecipe = () => {
    const allRecipes = useLoaderData();

    return (
        <section className='bg-main-light py-20'>
            <Container>
                <SectionHeader
                    title={<>Explore Our<span className="text-third"> Recipes Bucket</span>
                    </>}
                    subTitle={"All recipes"}
                ></SectionHeader>
                <div className='grid grid-cols-2 xm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 lg:gap-10'>
                    {
                        allRecipes.map(recipe => (
                            <SingleRecipe key={recipe._id} recipe={recipe}></SingleRecipe>
                        ))
                    }
                </div>
            </Container>
        </section>
    );
};

export default AllRecipe;