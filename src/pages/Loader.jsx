import React from 'react';

const Loader = () => {
    return (
        <div className='h-screen flex items-center justify-center'>
            <div className="relative w-[100px] h-[100px]">
                <div className="box1 absolute border-[16px] !border-third"></div>
                <div className="box2 absolute border-[16px]  !border-third"></div>
                <div className="box3 absolute border-[16px]  !border-third"></div>
            </div>
        </div>
    );
};

export default Loader;