import React from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import SingleRecipe from '../ui/SingleRecipe';
import Button from '../ui/Button';
import { Link } from 'react-router';

const TopRecipe = ({ recipesData }) => {

    const TopRecipes = recipesData.filter(recipe => recipe.likeCount >0)
    console.log(TopRecipes)
    const sortedRecipes = TopRecipes.sort((a,b) =>b.likeCount-a.likeCount).slice(0,6);
    console.log(sortedRecipes)


    return (
        <section className='bg-main-light py-20'>
            <Container>
                <SectionHeader
                    title={<>Top Recipes  <span className="text-third"> of the Week</span>
                    </>}
                    subTitle={"Top Recipes"}
                ></SectionHeader>
                <div className='grid grid-cols-2 xm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        sortedRecipes.map(recipe => <SingleRecipe key={recipe._id} recipe={recipe} />)
                    }
                </div>
                <div className='flex items-center justify-center mt-15'>
                    <Link to={"/all-recipe"}>
                        <Button btnType={"second"} btnText={"See All Recipes"}></Button>
                    </Link>
                </div>
            </Container>
        </section>
    );
};

export default TopRecipe;