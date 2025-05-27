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
import Loader from "../pages/Loader";
import { Suspense } from "react";

export const router = createBrowserRouter([
    {
        errorElement: <ErrorPage></ErrorPage>,
        path: "/",
        Component: Root,
        children: [
            {
                HydrateFallback: Loader,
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
                 HydrateFallback: Loader,
                loader: () => fetch("https://recipe-book-app-server-phi.vercel.app/recipes"),
                Component: AllRecipe
            },
            {
                path: "/recipes/:id",
                 HydrateFallback: Loader,
                loader: ({ params }) => fetch(`https://recipe-book-app-server-phi.vercel.app/recipes/${params.id}`),
                element:
                        <PrivateRoute><RecipeDetails></RecipeDetails></PrivateRoute>
            },
            {
                path: "/my-recipes/:email",
                 HydrateFallback: Loader,
                loader: ({ params }) => fetch(`https://recipe-book-app-server-phi.vercel.app/my-recipes/${params.email}`),
                element: <PrivateRoute><MyRecipe></MyRecipe></PrivateRoute>

            }
        ]
    }
])