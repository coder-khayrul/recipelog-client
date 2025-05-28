import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Navigate, useLoaderData, useParams } from 'react-router';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { SlLike } from 'react-icons/sl';
import { MdCategory } from 'react-icons/md';
import { FaRegClock } from 'react-icons/fa';
import Swal from 'sweetalert2';
import Button from '../ui/Button';
import UpdateModal from '../components/UpdateModal';

const MyRecipe = () => {
    const [recipes, setRecipes] = useState([])
    const [currentRecipe, setCurrentRecipe] = useState([]);
    const myRecipes = useLoaderData()
    const {user} = use(AuthContext)
    const {email} = useParams()
      useEffect(() => {
        setRecipes(myRecipes);
    }, [myRecipes]);

    if(user.email !== email){
        return <Navigate to={"/error"}></Navigate>
    }

  
    //handle recipe delete
    const handleDeleteRecipe = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#091D1C",
            cancelButtonColor: "#C09342",
            background: "#102B2A",
            color: "#fff",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://recipe-book-app-server-phi.vercel.app/recipes/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            const dueRecipes = myRecipes.filter(recipe => recipe._id != id)
                            setRecipes(dueRecipes)
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success",
                                timer: 3000,
                                background: "#102B2A",
                                color: "#fff",
                            });
                        }
                    })
            }
        });

    }

    //handle update recipe
    const handleUpdateForm = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form)
        const updateRecipe = Object.fromEntries(formData.entries())
        console.log(updateRecipe)

        //modify ingredientsList
        const ingredientList = updateRecipe.ingredients.split("\n").map(item => item.trim())
        updateRecipe.ingredients = ingredientList

        //modify instructionsList
        const instructionsList = updateRecipe.instructions.split("\n").map(item => item.trim())

        updateRecipe.instructions = instructionsList

        fetch(`https://recipe-book-app-server-phi.vercel.app/recipes/${currentRecipe._id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updateRecipe)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        title: "Recipe Updated Successfully!",
                        icon: "success",
                        draggable: true,
                        background: "#102B2A",
                        color: "#fff",
                        buttonsStyling: false,
                        customClass: {
                            confirmButton: 'popup-btn',
                        }
                    });
                }

            }
            )
    }

    const handleUpdateRecipe = (id) => {
        const modal = document.getElementById('my_modal_3');
        if (modal) {
            modal.showModal();
        }
        const currRecipe = recipes.find(recipe => recipe._id === id);
        setCurrentRecipe(currRecipe)

    };




    return (
        <section className='py-20 bg-main-light'>
            <Container>
                {recipes.length ?
                    <>
                        <SectionHeader title={"Manage Your Recipes"} subTitle={"Your Recipes"}></SectionHeader>
                        <div className='flex flex-col gap-8'>

                            {
                                recipes?.map(recipe => (
                                    <div key={recipe._id} className='group bg-main-dark p-7 rounded-2xl flex flex-col md:flex-row items-center-safe gap-5'>
                                        <div className='w-full md:w-4/12 mx-auto p-5'>
                                            <img className='outline-2 outline-offset-4 outline-dashed outline-white rounded-full mx-auto' src={recipe.image} alt="" />
                                        </div>
                                        <div className='w-full md:w-8/12'>
                                            <h3 className='text-white group-hover:text-third duration-700 text-[18px] md:text-[24px] mb-3 md:mb-4'>{recipe.title}</h3>
                                            <div className='flex justify-between'>
                                                <div className='flex items-center gap-2 justify-center'>
                                                    <span className='w-10 h-10 grid place-items-center rounded-full bg-main-light text-third'><MdCategory size={20}></MdCategory></span>
                                                    <span className='text-gray-200 text-sm md:text-[16px]'>{recipe.cuisineType}</span>
                                                </div>
                                                <div className='flex items-center gap-2 px-5 py-3 rounded-[50px] bg-main-light text-white text-sm'>
                                                    <SlLike size={20} />
                                                    <span>{recipe.likeCount}</span>
                                                </div>
                                            </div>
                                            <p className='flex items-center gap-2 text-gray-200'>
                                                <span className='w-10 h-10 grid place-items-center rounded-full bg-main-dark text-third'><FaRegClock size={20}></FaRegClock></span>

                                                <span>{recipe.preparationTime}</span>
                                            </p>
                                            <div className='flex gap-2 flex-wrap  mt-4'>
                                                {

                                                    recipe?.categories?.map((category, index) =>
                                                        <div key={index} className='px-3 py-1 bg-main-light rounded-[50px] text-gray-300 text-sm capitalize'>
                                                            {category}
                                                        </div>
                                                    )
                                                }
                                            </div>
                                            <div className='flex flex-col md:flex-row gap-8 w-full mt-5'>
                                                <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                                                    <h3 className='text-third text-[20px] mb-3'>Instructions</h3>
                                                    <hr className=' border-third' />
                                                    <ul className='mt-5 px-3  flex flex-col gap-2 list-disc pl-8'>
                                                        {
                                                            recipe?.instructions?.map((item, index) => (
                                                                <li key={index} className='text-gray-300 text-[15px]'>{item}</li>
                                                            ))
                                                        }
                                                    </ul>
                                                </div>
                                                <div className='bg-main-light rounded-2xl p-5 w-full md:w-1/2'>
                                                    <h3 className='text-third text-[20px] mb-3'>Ingridents</h3>
                                                    <hr className=' border-third' />
                                                    <ol className='mt-5 flex flex-col gap-2 px-3 pl-8 list-decimal' >
                                                        {
                                                            recipe?.ingredients?.map((item, index) => (
                                                                <li key={index} className='text-gray-300 text-[15px]'>{item}</li>
                                                            ))
                                                        }
                                                    </ol>
                                                </div>

                                            </div>
                                            <div className='flex gap-5'>
                                                <button onClick={() => handleUpdateRecipe(recipe._id)} className='py-2 px-4 md:py-4 md:px-7 cursor-pointer  rounded-[50px] text-[14px] md:text-[17px] font-medium  border border-transparent   duration-700 bg-main-light text-white hover:border-third hover:text-white hover:bg-third w-full mt-4 md:mt-7'>Update</button>
                                                <button onClick={() => handleDeleteRecipe(recipe._id)} className='py-2 px-4 md:py-4 md:px-7 cursor-pointer  rounded-[50px] text-[14px] md:text-[17px] font-medium  border border-transparent   duration-700 bg-third text-white hover:border-third hover:text-third hover:bg-main-dark w-full mt-4 md:mt-7'>Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </>
                    :
                    <div className='flex items-center justify-center flex-col'>
                        <h3 className='text-[28px] md:text-[40px] text-gray-200 mb-7 font-semibold'>You Haven't Added Any Recipe Yet</h3>
                        <Link to={"/add-recipe"}>
                            <Button btnText={"Let's Discover Recipe"} btnType={"secondary"}></Button>
                        </Link>
                    </div>
                }
            </Container>
            <dialog id="my_modal_3" className="modal !z-[1]">
                <UpdateModal handleUpdateForm={handleUpdateForm} currentRecipe={currentRecipe}></UpdateModal>
            </dialog>
        </section>
    );
};

export default MyRecipe;