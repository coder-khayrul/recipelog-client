import { createBrowserRouter } from "react-router";
import Root from "../MainLayout/Root";
import Home from "../pages/Home";
import AllRecipe from "../pages/AllRecipe";
import MyRecipe from "../pages/MyRecipe";
import ErrorPage from "../pages/ErrorPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AddRecipe from "../pages/AddRecipe";
import PrivateRoute from "./PrivateRoute";
import RecipeDetails from "../pages/RecipeDetails";

export const router = createBrowserRouter([
    {
        errorElement: <ErrorPage></ErrorPage>,
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch("https://recipe-book-app-server-phi.vercel.app/recipes"),
                Component: Home
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/add-recipe",
                element: <PrivateRoute><AddRecipe></AddRecipe></PrivateRoute>
            },
            {
                path: "/all-recipe",
                loader: () => fetch("https://recipe-book-app-server-phi.vercel.app/recipes"),
                Component: AllRecipe
            },
            {
                path: "/recipes/:id",
                loader: ({params})=> fetch(`https://recipe-book-app-server-phi.vercel.app/recipes/${params.id}`),
                element: <RecipeDetails></RecipeDetails>
            },
            {
                path: "/my-recipes/:email",
                loader: ({params}) => fetch(`https://recipe-book-app-server-phi.vercel.app/my-recipes/${params.email}`),
                element: <PrivateRoute><MyRecipe></MyRecipe></PrivateRoute>

            }
        ]
    }
])