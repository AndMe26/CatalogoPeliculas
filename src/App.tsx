import { RouterProvider } from "react-router/dom";
import { movieRouter } from "./components/appRouter";


function App() {


  return (
    <RouterProvider router={movieRouter}/>
  )
}

export default App
