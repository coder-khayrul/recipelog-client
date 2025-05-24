import React from 'react';
import { FaRegClock } from 'react-icons/fa';
import { MdCategory } from 'react-icons/md';
import { SlLike } from 'react-icons/sl';

const RecipeInfo = () => {
    return (
        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2 flex flex-col gap-3'>
            <div className='flex justify-end'>
                <div className='flex items-center gap-2 px-8 py-4 rounded-[50px] bg-main-dark text-white text-sm'>
                    <SlLike size={20} color='#C09342' />
                    <span>0</span>
                </div>
            </div>
            <h3 className='text-third text-[22px] md:text-[28px] xl:text-[35px] '>Murgi Biriany Polwo</h3>
            <div className='flex items-center gap-2'>
                <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><MdCategory size={20}></MdCategory></span>
                <span className='text-gray-200 text-sm md:text-[16px]'>recipe.cuisineType</span>
            </div>
            <p className='flex items-center gap-2 text-gray-200'>
                <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><FaRegClock size={20}></FaRegClock></span>

                <span>20 Min</span>
            </p>
            <div className='flex gap-2 flex-wrap  mt-4'>
                <div className='px-3 py-1 bg-main-dark rounded-[50px] text-gray-300 text-sm capitalize'>
                    category
                </div>
                <div className='px-3 py-1 bg-main-light rounded-[50px] text-gray-300 text-sm capitalize'>
                    category
                </div>
                <div className='px-3 py-1 bg-main-light rounded-[50px] text-gray-300 text-sm capitalize'>
                    category
                </div>
                {/* {
                                   recipe.categories.map((category, index) =>
                                       <div key={index} className='px-3 py-1 bg-main-light rounded-[50px] text-gray-300 text-sm capitalize'>
                                           {category}
                                       </div>
                                   )
                               } */}
            </div>
        </div>
    );
};

export default RecipeInfo;