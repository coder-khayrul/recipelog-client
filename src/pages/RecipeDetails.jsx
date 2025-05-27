import React, { use, useState } from 'react';
import Container from '../ui/Container';
import RecipeInfo from '../components/RecipeInfo';
import { useLoaderData } from 'react-router';
import { Bounce } from 'react-awesome-reveal';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

const RecipeDetails = () => {
    const recipe = useLoaderData();
    const { user } = use(AuthContext)
    const [likeCount, setLikeCount] = useState(recipe.likeCount ? parseInt(recipe.likeCount) : 0);

    const handleLikeCount = () => {
        if (recipe.email !== user.email) {
            setLikeCount(prevCount => prevCount + 1);

            fetch(`https://recipe-book-app-server-phi.vercel.app/recipes/${recipe._id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    likeCount: likeCount + 1
                })
            })
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                })
        } else {
            Swal.fire({
                title: "Hand's UP! Cheating Cheating!",
                text: `"${recipe.title}" is your recipe. so you might not able to like this.`,
                icon: "question",
                background: "#102B2A",
                color: "#fff",
            });
        }
    }




    return (
        <section className='py-20 bg-main-dark'>
            <Container>
                <div className='flex flex-col gap-8 w-full lg:w-11/12 mx-auto'>
                    <div className='flex justify-center'>
                        <Bounce>
                            <div className='py-3 px-5 bg-main-light text-center text-white rounded-[50px] border border-third flex items-center gap-2'><span className='bg-third w-7 h-7 rounded-lg grid place-items-center text-[18px]'>{likeCount}</span> people interested in this recipe</div>
                        </Bounce>

                    </div>
                    <div className='flex gap-8 w-full'>
                        <div className='bg-main-light rounded-2xl p-8 w-full md:w-1/2 flex items-center justify-center'>
                            <img src={recipe.image} alt="" />
                        </div>
                        <RecipeInfo handleLikeCount={handleLikeCount} likeCount={likeCount} recipe={recipe}></RecipeInfo>
                    </div>
                    <div className='flex gap-8 w-full '>
                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                            <h3 className='text-third text-[20px] mb-3'>Instructions</h3>
                            <hr className=' border-third' />
                            <ul className='mt-5 px-3  flex flex-col gap-2 list-disc pl-8'>
                                {
                                    recipe.instructions.map((item, index) => (
                                        <li key={index} className='text-gray-300 text-[15px]'>{item}</li>
                                    ))
                                }

                            </ul>
                        </div>
                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                            <h3 className='text-third text-[20px] mb-3'>Ingridents</h3>
                            <hr className=' border-third' />
                            <ol className='mt-5 flex flex-col gap-2 px-3 pl-8 list-decimal' >
                                {
                                    recipe.ingredients.map((item, index) => (
                                        <li key={index} className='text-gray-300 text-[15px]'>{item}</li>
                                    ))
                                }
                            </ol>
                        </div>

                    </div>
                </div>
            </Container>
        </section>
    );
};

export default RecipeDetails;