import MoviesDetailsPage from "../pages/MoviesDetailsPage";
import HomePage from "../pages/HomePage";
import { createBrowserRouter } from "react-router";


export const movieRouter = createBrowserRouter([
    {
        path: '/',
        element: <HomePage/>

    },
    {
        path: 'movies/:id',
        element: <MoviesDetailsPage/>

    },





])