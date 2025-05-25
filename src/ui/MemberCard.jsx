import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const MemberCard = ({name,img,role,description,fb,ln,insta}) => {
    return (
        
            <div className="relative overflow-hidden transition duration-300 transform rounded-xl shadow-lg lg:hover:-translate-y-2 hover:shadow-2xl h-80">
                <img
                className='object-cover h-full w-full'
                    src={img}
                    alt="Person"
                />
                <div className="absolute inset-0 flex flex-col justify-center px-5 py-4 text-center transition-opacity duration-300 bg-main-dark  opacity-0 hover:opacity-100">
                    <p className="mb-1 text-[22px] font-bold text-third">
                        {name}
                    </p>
                    <p className="mb-4 text-sm italic text-gray-100">{role}</p>
                    <p className="mb-5 text-sm tracking-wide text-gray-400">
                        {description}
                    </p>
                    <div className="flex items-center justify-center space-x-3">
                        <a
                            href={fb ? fb :"#"}
                            className="h-12 w-12 rounded-full bg-third text-white hover:bg-main-dark duration-700 grid place-items-center"
                        >
                            <FaFacebook size={20} />
                        </a>
                        <a
                            href={insta ? insta :"#"}
                            className="h-12 w-12 rounded-full bg-third text-white hover:bg-main-dark duration-700 grid place-items-center"
                        >
                            <FaInstagram size={20} />
                        </a>
                        <a
                            href={ln ? ln :"#"}
                            className="h-12 w-12 rounded-full bg-third text-white hover:bg-main-dark duration-700 grid place-items-center"
                        >
                            <FaLinkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
    );
};

export default MemberCard;