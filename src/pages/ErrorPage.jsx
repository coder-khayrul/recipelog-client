import React from 'react';
import Header from '../components/Header';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <>
            <Header></Header>
            <div className='py-20 flex min-h-screen flex-col items-center'>
                <img className='w-[280px] mx-auto' src="/image/error-page.png" alt="" />
                <h2 className='text-main-light font-bold text-4xl mt-5'>404 - Page Not Found</h2>
                <p className='text-[#666] mt-3 mb-10 text-center'>The page you are looking for doesn't exist OR Your Are unable to visit this page.</p>
                <Link to={"/"}>
                    <button className="bg-main-dark text-white px-8 py-3 rounded-[50px] text-[15px] font-medium border border-transparent hover:bg-third hover:text-white hover:border-third duration-700 cursor-pointer">Go To Back Home</button>
                </Link>
            </div>
        </>

    );
};

export default ErrorPage;