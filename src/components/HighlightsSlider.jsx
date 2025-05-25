import React from 'react';
import Marquee from 'react-fast-marquee';
import { FaStarOfLife } from 'react-icons/fa6';

const HighlightsSlider = () => {
    return (
        <section className='py-10 bg-main-dark'>
            <Marquee
                className='marquee-main'
            >
                <div className='flex items-center group'>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>italian</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Bangladeshi</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Chines</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Indian</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Australian</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Indunasian</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                    <div className='text-third uppercase text-[60px] font-bold ml-8 marquee-child'>Thai</div>
                    <FaStarOfLife className={"ml-8"} size={45} color='#C09342'/>
                </div>

            </Marquee>
        </section>
    );
};

export default HighlightsSlider;