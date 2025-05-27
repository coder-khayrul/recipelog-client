import React from 'react';
import Container from '../ui/Container';
import { Typewriter } from 'react-simple-typewriter';

const Featues = () => {
    return (
        <section className='bg-main-dark py-20'>
            <Container>
                <div className='grid gap-10 lg:grid-cols-2'>
                    <div className="flex flex-col justify-center">
                        <div className="max-w-xl mb-8">
                            <h1 className='max-w-lg mb-6 font-sans text-3xl font-bold tracking-tight text-gray-200 sm:text-4xl  leading-[3.2rem]'>
                                <span style={{ fontWeight: 'normal' }}>
                                    Stories Behind Every Recipe Start With{' '}
                                </span>
                                <span style={{ color: '#C09342', fontWeight: 'bold' }}>
                                    <Typewriter
                                        words={['Explore', 'Discover', 'Savor', 'Share']}
                                        loop={0}
                                        cursor
                                        cursorStyle='_'
                                        typeSpeed={70}
                                        deleteSpeed={50}
                                        delaySpeed={1000}
                                    />
                                </span>
                            </h1>

                            <p className="text-base text-gray-300 md:text-[15px]">
                                Discover handpicked recipes passed down through generations. Each dish tells a story of flavor, love, and cultural heritage.
                            </p>
                        </div>
                        <div className="grid gap-8 row-gap-8 sm:grid-cols-2">
                            <div>
                                <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-main-light text-white">
                                    <svg
                                        className="w-10 h-10 text-deep-purple-accent-400"
                                        stroke="currentColor"
                                        viewBox="0 0 52 52"
                                    >
                                        <polygon
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            fill="none"
                                            points="29 13 14 29 25 29 23 39 38 23 27 23"
                                        />
                                    </svg>
                                </div>
                                <h6 className="mb-2 font-semibold leading-5 text-third">
                                    Easy-to-Follow Guide
                                </h6>
                                <p className="text-sm text-gray-300">
                                    Step-by-step instructions make every recipe simple for beginners and exciting for pros.
                                </p>
                            </div>
                            <div>
                                <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-main-light text-white">
                                    <svg
                                        className="w-10 h-10 text-deep-purple-accent-400"
                                        stroke="currentColor"
                                        viewBox="0 0 52 52"
                                    >
                                        <polygon
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            fill="none"
                                            points="29 13 14 29 25 29 23 39 38 23 27 23"
                                        />
                                    </svg>
                                </div>
                                <h6 className="mb-2 font-semibold leading-5 text-third">
                                    Authentic Recipes
                                </h6>
                                <p className="text-sm text-gray-300">
                                    Enjoy traditional meals crafted with original ingredients and time-honored cooking methods.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-center -mx-4 lg:pl-8">
                            <div className="flex flex-col items-end px-3">
                                <img
                                    className="object-cover mb-6 rounded-2xl shadow-lg h-28 sm:h-48 xl:h-70 w-28 sm:w-48 xl:w-70 border border-third"
                                    src="./image/img-2.jpg"
                                    alt=""
                                />
                                <img
                                    className="object-cover w-20 h-20 rounded-2xl shadow-lg sm:h-32 xl:h-50 sm:w-32 xl:w-50 border border-third"
                                    src="./image/img-1.jpg"
                                    alt=""
                                />
                            </div>
                            <div className="px-3">
                                <img
                                    className="object-cover w-40 h-40 rounded-2xl shadow-lg sm:h-64 xl:h-80 sm:w-64 xl:w-80 border border-third"
                                    src="./image/img-3.jpg"
                                    alt=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>

    );
};

export default Featues;