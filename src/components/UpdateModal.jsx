import React from 'react';

const UpdateModal = ({ handleUpdateForm, currentRecipe}) => {

    return (
        <div className="modal-box p-0 max-w-[98%] lg:max-w-[1000px] bg-main-light !z-[1]">
            <form method="dialog">
                <button className="h-12 w-12 rounded-full grid place-items-center text-white bg-third absolute right-2 top-2">✕</button>
            </form>
            <form className=" bg-main-light p-10 rounded-2xl flex flex-col gap-6" onSubmit={handleUpdateForm}>
                <div className='flex flex-col md:flex-row justify-between gap-6'>
                    <div className='w-full md:w-1/2'>
                        <label className="block text-third">Recipe Title</label>
                        <input type="text" name="title" placeholder="Biriani Polow" defaultValue={currentRecipe.title} className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                    </div>
                    <div className='w-full md:w-1/2'>
                        <label className="block text-third">Themb image</label>
                        <input type="text" name="image" placeholder="https://recipe.png" defaultValue={currentRecipe.image} className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                    </div>
                </div>
                <div className='flex flex-col md:flex-row justify-between gap-6'>
                    <div className='w-full md:w-1/2'>
                        <label className="block text-third">Cuisine Type</label>
                        <select name="cuisineType" defaultValue={currentRecipe.cuisineType} className='w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700'>
                            <option disabled={true} value="0">Select Cuisine</option>
                            <option value="Italian">Italian</option>
                            <option value="Indian">Indian</option>
                            <option value="Chinese">Chinese</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                    <div className='w-full md:w-1/2'>
                        <label className="block text-third">Preparation Time</label>
                        <input type="text" name="preparationTime" placeholder="Two hrs" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" defaultValue={currentRecipe.preparationTime} required />
                    </div>
                </div>
                <div className='mt-4'>
                    <label className="block text-third">Ingredients</label>
                    <textarea type="text" defaultValue={currentRecipe.ingredients?.join("\n")} name="ingredients" rows={5} placeholder="e.g. 
- 2 cups of flour
- 1 tsp baking powder
- 1/2 cup sugar
- 1 egg
- 1 cup milk" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required></textarea>
                </div>
                <div className='mt-4'>
                    <label className="block text-third">Instructions</label>
                    <textarea type="text" defaultValue={currentRecipe.instructions?.join("\n")} name="instructions" rows={5} placeholder="e.g.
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
                        onFocus={(e) => e.target.blur()}
                        minLength="6" className="w-full px-4 py-4 rounded-lg bg-main-dark text-gray-200 placeholder-gray-400 mt-2 border border-main-dark focus:border-third focus:outline-none duration-700" required />
                </div>
                <button type="submit" className="w-full block bg-third hover:bg-main-dark focus:bg-main-dark text-white font-semibold rounded-lg duration-700 cursor-pointer
              px-4 py-4 mt-6">Save Changes</button>
            </form>
        </div>
    );
};

export default UpdateModal;