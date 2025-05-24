import React, { use } from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const AddRecipe = () => {
    const {user} = use(AuthContext)
    console.log(user.email)
    const handleAddRecipeForm = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const recipeData = Object.fromEntries(formData.entries());

        //modify selected categories
        const categoryOptions = ['breakfast', 'lunch', 'dinner', 'dessert', 'vegan'];
        const categories = categoryOptions.filter(option => recipeData[option])
        categoryOptions.forEach(option => delete recipeData[option]);
        recipeData.categories = categories

        //modify ingredientsList
        const ingredientList = recipeData.ingredients.split("\n").map(item => item.trim())
        console.log(ingredientList);
        recipeData.ingredients = ingredientList

        //modify instructionsList
        const instructionsList = recipeData.instructions.split("\n").map(item => item.trim())
        console.log(instructionsList);
        recipeData.instructions = instructionsList
        recipeData.email = user.email

        fetch("https://recipe-book-app-server-phi.vercel.app/recipes", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(recipeData)
        })
            .then(res => res.json())
            .then(data => {
                console.log("post data", data)
                Swal.fire({
                    title: "Recipe Successfully Added!",
                    icon: "success",
                    draggable: true,
                    background: "#102B2A",
                    timer: 3000,
                    color: "#fff",
                    buttonsStyling: false,
                    customClass: {
                        confirmButton: 'popup-btn',
                    }
                });
            }
            )
    }
    return (
        <section className='bg-main-dark py-20'>
            <Container>
                <SectionHeader title={"Share Your Signature Dish"} subTitle={"Create and share now"}></SectionHeader>
                <div className='w-full md:w-10/12 mx-auto '>
                    <form className="mt-6 bg-main-light p-10 rounded-2xl flex flex-col gap-6" onSubmit={handleAddRecipeForm}>
                        <div className='flex flex-col md:flex-row justify-between gap-6'>
                            <div className='w-full md:w-1/2'>
                                <label className="block text-third">Recipe Title</label>
                                <input type="text" name="title" placeholder="Biriani Polow" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                            </div>
                            <div className='w-full md:w-1/2'>
                                <label className="block text-third">Themb image</label>
                                <input type="text" name="image" placeholder="https://recipe.png" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row justify-between gap-6'>
                            <div className='w-full md:w-1/2'>
                                <label className="block text-third">Cuisine Type</label>
                                <select name="cuisineType" defaultValue="Select Cuisine" className='w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700'>
                                    <option disabled={true} value="0">Select Cuisine</option>
                                    <option value="Italian">Italian</option>
                                    <option value="Italian">Indian</option>
                                    <option value="Italian">Chinese</option>
                                    <option value="Italian">Others</option>
                                </select>
                            </div>
                            <div className='w-full md:w-1/2'>
                                <label className="block text-third">Preparation Time</label>
                                <input type="text" name="preparationTime" placeholder="Two hrs" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                            </div>
                        </div>
                        <div className='mt-4'>
                            <label className="block text-third">Ingredients</label>
                            <textarea type="text" name="ingredients" rows={5} placeholder="e.g. 
- 2 cups of flour
- 1 tsp baking powder
- 1/2 cup sugar
- 1 egg
- 1 cup milk" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required></textarea>
                        </div>
                        <div className='mt-4'>
                            <label className="block text-third">Instructions</label>
                            <textarea type="text" name="instructions" rows={5} placeholder="e.g.
1. Preheat oven to 350°F (175°C).
2. Mix flour, sugar, and baking powder.
3. Add eggs and milk, then stir well.
4. Pour into a greased pan.
5. Bake for 30 minutes until golden brown." className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required></textarea>
                        </div>
                        <div>
                            <h3 className='text-third mb-5'>Select Categories</h3>
                            <div className='flex flex-col md:flex-row flex-wrap gap-6'>
                                <label className="text-gray-200 text-[15px] flex gap-3 items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name='breakfast'
                                        className="checkbox  bg-main-dark border-gray-500 checked:bg-third checked:text-white"
                                    />
                                    <span>Breakfast</span>
                                </label>
                                <label className="text-gray-200 text-[15px] flex gap-3 items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name='lunch'
                                        className="checkbox  bg-main-dark border-gray-500 checked:bg-third checked:text-white"
                                    />
                                    <span>Lunch</span>
                                </label>
                                <label className="text-gray-200 text-[15px] flex gap-3 items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name='dinner'
                                        className="checkbox  bg-main-dark border-gray-500 checked:bg-third checked:text-white"
                                    />
                                    <span>Dinner</span>
                                </label>
                                <label className="text-gray-200 text-[15px] flex gap-3 items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name='dessert'
                                        className="checkbox  bg-main-dark border-gray-500 checked:bg-third checked:text-white"
                                    />
                                    <span>Dessert</span>
                                </label>
                                <label className="text-gray-200 text-[15px] flex gap-3 items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name='vegan'
                                        className="checkbox  bg-main-dark border-gray-500 checked:bg-third checked:text-white"
                                    />
                                    <span>Vegan </span>
                                </label>
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="block text-third">Like Count</label>
                            <input type="number" name="likeCount" defaultValue={0}
                                readOnly
                                value="0"
                                onFocus={(e) => e.target.blur()}
                                minLength="6" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                        </div>
                        <button type="submit" className="w-full block bg-third hover:bg-main-dark focus:bg-main-dark text-white font-semibold rounded-lg duration-700 cursor-pointer
              px-4 py-4 mt-6">Add Recipe</button>
                    </form>
                </div>
            </Container>
        </section>
    );
};

export default AddRecipe;