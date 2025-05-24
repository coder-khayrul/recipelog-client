import React from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { SlLike } from 'react-icons/sl';
import { MdCategory } from 'react-icons/md';
import { FaRegClock } from 'react-icons/fa';
import RecipeInfo from '../components/RecipeInfo';

const RecipeDetails = () => {
    return (
        <section className='py-20 bg-main-dark'>
            <Container>
                <div className='flex flex-col gap-8 w-full lg:w-11/12 mx-auto'>
                    <div className='flex gap-8 w-full'>
                        <div className='bg-main-light rounded-2xl p-8 w-full md:w-1/2 flex items-center justify-center'>
                            <img src="https://i.ibb.co/fzMMwBfr/recipe-2.png" alt="" />
                        </div>
                        <RecipeInfo></RecipeInfo>
                    </div>
                    <div className='flex gap-8 w-full '>
                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                        <h3 className='text-third text-[25px] mb-3'>Instructions</h3>
                        <hr className=' border-third'/>
                            <ul className='mt-5 px-3 list-disc pl-8'>
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                            </ul>
                        </div>
                        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                        <h3 className='text-third text-[25px] mb-3'>Ingridents</h3>
                        <hr className=' border-third'/>
                            <ol className='mt-5 px-3 pl-8 list-decimal' >
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                                <li className='text-gray-300 text-[15px]'>Hello</li>
                            </ol>
                        </div>

                    </div>
                </div>
            </Container>
        </section>
    );
};

export default RecipeDetails;