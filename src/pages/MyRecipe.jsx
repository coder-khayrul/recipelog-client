import React from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLoaderData } from 'react-router';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { SlLike } from 'react-icons/sl';
import { MdCategory } from 'react-icons/md';
import { FaRegClock } from 'react-icons/fa';

const MyRecipe = () => {

    const myRecipes = useLoaderData()
    console.log(myRecipes)
    return (
        <section className='py-20 bg-main-light'>
            <Container>
                <SectionHeader title={"Manage Your Recipes"} subTitle={"Your Recipes"}></SectionHeader>
                <div className='flex flex-col gap-8'>
                    {
                        myRecipes.map(recipe => (
                            <div className='group bg-main-dark p-7 rounded-2xl flex items-center-safe gap-5'>
                                <div className='w-4/12 mx-auto p-5'>
                                    <img className='outline-2 outline-offset-4 outline-dashed outline-white rounded-full mx-auto' src={recipe.image} alt="" />
                                </div>
                                <div className='w-8/12'>
                                    <h3 className='text-white group-hover:text-third duration-700 text-[18px] md:text-[24px] mb-3 md:mb-4'>{recipe.title}</h3>
                                    <div className='flex justify-between'>
                                        <div className='flex items-center gap-2 justify-center'>
                                            <span className='w-10 h-10 grid place-items-center rounded-full bg-main-light text-third'><MdCategory size={20}></MdCategory></span>
                                            <span className='text-gray-200 text-sm md:text-[16px]'>{recipe.cuisineType}</span>
                                        </div>
                                        <div className='flex items-center gap-2 px-5 py-3 rounded-[50px] bg-main-light text-white text-sm'>
                                            <SlLike size={20} />
                                            <span>{recipe.likeCount}</span>
                                        </div>
                                    </div>
                                    <p className='flex items-center gap-2 text-gray-200'>
                                        <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><FaRegClock size={20}></FaRegClock></span>

                                        <span>{recipe.preparationTime}</span>
                                    </p>
                                    <div className='flex gap-2 flex-wrap  mt-4'>
                                        {
                                            recipe.categories.map((category, index) =>
                                                <div key={index} className='px-3 py-1 bg-main-light rounded-[50px] text-gray-300 text-sm capitalize'>
                                                    {category}
                                                </div>
                                            )
                                        }
                                    </div>
                                    <div className='flex gap-8 w-full mt-5'>
                                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                                            <h3 className='text-third text-[20px] mb-3'>Instructions</h3>
                                            <hr className=' border-third' />
                                            <ul className='mt-5 px-3  flex flex-col gap-2 list-disc pl-8'>
                                                {
                                                    recipe.instructions.map(item => (
                                                        <li className='text-gray-300 text-[15px]'>{item}</li>
                                                    ))
                                                }

                                            </ul>
                                        </div>
                                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                                            <h3 className='text-third text-[20px] mb-3'>Ingridents</h3>
                                            <hr className=' border-third' />
                                            <ol className='mt-5 flex flex-col gap-2 px-3 pl-8 list-decimal' >
                                                {
                                                    recipe.ingredients.map(item => (
                                                        <li className='text-gray-300 text-[15px]'>{item}</li>
                                                    ))
                                                }
                                            </ol>
                                        </div>

                                    </div>
                                    <div className='flex gap-5'>
                                        <button className='py-2 px-4 md:py-4 md:px-7 cursor-pointer  rounded-[50px] text-[14px] md:text-[17px] font-medium  border border-transparent   duration-700 bg-main-light text-white hover:border-third hover:text-third hover:bg-white w-full mt-4 md:mt-7'>Update</button>
                                        <button className='py-2 px-4 md:py-4 md:px-7 cursor-pointer  rounded-[50px] text-[14px] md:text-[17px] font-medium  border border-transparent   duration-700 bg-third text-white hover:border-third hover:text-third hover:bg-white w-full mt-4 md:mt-7'>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    }

                </div>
            </Container>
        </section>
    );
};

export default MyRecipe;