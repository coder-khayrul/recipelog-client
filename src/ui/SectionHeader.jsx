import React from 'react';
import { JackInTheBox, Roll } from 'react-awesome-reveal';
import { GiHotMeal } from 'react-icons/gi';

const SectionHeader = ({ subTitle, title }) => {
    return (
        <div className='flex items-center justify-center flex-col mb-15 gap-3'>
            <Roll>
               <div className='flex items-center gap-2 text-third text-[14px] md:text-[16px] uppercase font-medium italic'>
                <GiHotMeal size={26}/>
                <span className=''>{subTitle}</span>
                <GiHotMeal size={26}/>
            </div> 
            </Roll>
            <JackInTheBox>
                <h2 className='font-semibold text-[30px] md:text-[42px] text-center text-white'>{title}</h2>
            </JackInTheBox>
            
        </div>
    );
};

export default SectionHeader;