export interface IMovie {
    readonly id: number,
    imagen : string,
    titulo: string,
    puntuacion: number,
    año: number,
    genero: string,
    director: string,
    duracion: number,
    descripcion?: string

}



export const MovieCard = ({ imagen,titulo,puntuacion,año,genero,director,duracion,descripcion}:IMovie) => {
  return (
    <article className="">
      <div className="">
        <img
          className="imagen"
          src={imagen}
          alt={`descripcion de la imagen`}
        />

        <span className="">
          ⭐ {puntuacion}
        </span>
      </div>

      <div className="">
        <header className="">
          <h2 className="">
            {titulo}
          </h2>

          <span className="">
            {año}
          </span>
        </header>

        <div className="">
          <p>
            <strong>Género:</strong> {genero}
          </p>

          <p>
            <strong>Director:</strong> {director}
          </p>

          <p>
            <strong>Duración:</strong> {duracion} minutos
          </p>
        </div>

        <p className="">
          {descripcion}
        </p>

        <button
          className=""
          type="button"
        >
          Ver detalles
        </button>
      </div>
    </article>
  );
}


export default MovieCard;