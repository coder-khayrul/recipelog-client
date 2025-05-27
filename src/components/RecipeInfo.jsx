import React from 'react';
import { FaRegClock } from 'react-icons/fa';
import { MdCategory } from 'react-icons/md';
import { SlLike } from 'react-icons/sl';
import { BiSolidLike } from "react-icons/bi";
import { Bounce } from 'react-awesome-reveal';

const RecipeInfo = ({ recipe,handleLikeCount,likeCount }) => {

    return (
        <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2 flex flex-col gap-3'>
            <div className='flex justify-end'>
                <div onClick={handleLikeCount} className='flex items-center gap-2 px-8 py-4 rounded-[50px] bg-main-dark text-white text-sm cursor-pointer'>
                    {
                        likeCount > 0 ?
                            <Bounce>
                                <BiSolidLike size={25} color='#C09342'></BiSolidLike>

                            </Bounce>
                            :
                            <SlLike size={25} color='#C09342' />
                    }
                    <span className='text-[18px]'>{likeCount}</span>
                </div>
            </div>
            <h3 className='text-third text-[22px] md:text-[28px] xl:text-[35px] mb-3 text-gray-200'>{recipe.title}</h3>
            <div className='flex items-center gap-2'>
                <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><MdCategory size={20}></MdCategory></span>
                <span className='text-gray-200 text-sm md:text-[16px]'>Cuisine: {recipe.cuisineType}</span>
            </div>
            <p className='flex items-center gap-2 text-gray-200'>
                <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><FaRegClock size={20}></FaRegClock></span>

                <span>Preparation Time: {recipe.preparationTime}</span>
            </p>
            <h4 className='text-third text-[20px] mt-4'>Categories</h4>
            <div className='flex gap-2 flex-wrap mt-1'>
                {
                    recipe.categories.map((category, index) =>
                        <div key={index} className='px-5 py-2 bg-main-dark rounded-[50px] text-gray-300 text-sm capitalize'>
                            {category}
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default RecipeInfo;