import React, { use, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { AuthContext } from '../context/AuthContext';
import { IoIosArrowDropdown } from 'react-icons/io';

const Header = () => {
    const { user,userSignOut } = use(AuthContext)
    const [isVisible, setIsVisible] = useState(false)
    const navigate = useNavigate()
    const handleSignOut = () => {
        userSignOut()
            .then(() => console.log("Sign Out Successfully"))
            .catch((err) => console.warn(err))
        navigate("/")
    }


    //handle profile card 
    const handleProfileCard = () => {
        setIsVisible(prevSate => !prevSate)
    }
    const navLinks = <>
        <li className='text-white'><NavLink to={"/"}>Home</NavLink></li>
        <li className='text-white'><NavLink to={"/all-recipe"}>All Recipe</NavLink></li>
        <li className='text-white'><NavLink to={`/my-recipes/${user && user.email}`}>My Recipe</NavLink></li>
        {
            user && <li className='text-white'><NavLink to={`/add-recipe`}>Add Recipe</NavLink></li>
        }
    </>

    return (
        <header className=' bg-main-light py-3 border-b-2 border-b-main-dark'>
            <Container>
                <div className="navbar justify-content-between">
                    <div className="navbar-start">
                        <ul className="menu menu-horizontal px-1  hidden md:flex">
                            {navLinks}
                        </ul>
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className=" md:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white " fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-main-dark">
                                {navLinks}
                            </ul>
                        </div>
                    </div>
                    <div className="navbar-center ">
                        <a href="#">
                            <img className='w-30 md:w-50' src="./image/recipe-log.png" alt="" />
                        </a>
                    </div>
                    <div className="navbar-end gap-5">
                        {
                            user ?
                                <>
                                    <div onClick={handleProfileCard} className='px-3 py-2 bg-main-dark rounded-[50px] flex  items-center gap-2 group  relative'>
                                        <img className='w-10 h-10 rounded-full object-cover border border-gray-400' src={user.photoURL} alt="" />
                                        <div>
                                            <IoIosArrowDropdown size={40} className='text-gray-400 group-hover:text-second duration-700' />
                                        </div>
                                        <ul className={`absolute bottom-0 p-5 rounded-md right-0 z-[99] translate-y-[100%] bg-main-dark   w-60 shadow-md shadow-[#d4d4d436] ${isVisible ? "block" : "hidden"}`}>
                                            <li className='mb-3'>
                                                <h4 className='text-[20px]  font-medium text-white capitalize'>{user.displayName}</h4>
                                                <span className='text-gray-200 text-[16px]'>{user.name}</span>
                                            </li>
                                            <li>
                                                <button onClick={handleSignOut} className='px-6 py-3 rounded-xl bg-third hover:bg-main-light text-white text-[16px] cursor-pointer hover:bg-second duration-700'>Log Out</button>
                                            </li>
                                        </ul>
                                    </div>
                                </>
                                :
                                <>
                                    <Link to={"/login"}>
                                        <Button btnText="Login" btnType="second"></Button>
                                    </Link>
                                    <Link to={"/register"}>
                                        <Button btnText="Register" btnType="primary"></Button>
                                    </Link>
                                </>
                        }
                    </div>
                </div>
            </Container>
        </header>


    );
};

export default Header;