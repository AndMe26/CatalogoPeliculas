import { movies } from "../data/movies.data";
import { MovieCard } from "../components/MovieCard"

function HomePage() {
    return (
        <div>
            <h1>  Bienvenido al cine</h1>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap4">
                {
                    movies.map((movie) => (

                        <MovieCard
                        id={movie.id}
                            año={movie.año}
                            genero={movie.genero}
                            director={movie.director}
                            duracion={movie.duracion}
                            puntuacion={movie.puntuacion}
                            imagen={movie.imagen}
                            descripcion={movie.descripcion}
                            titulo={movie.titulo}
                        />




                    ))
                }
            </div>


            
        </div>
    )
}

export default HomePage