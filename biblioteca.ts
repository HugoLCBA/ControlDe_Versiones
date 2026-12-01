interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

const LIMITE_PRESTAMOS = 3;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false }
];

let prestamosActivos = 0;

// ALUMNO 1: Mostrar todos los libros
function mostrarLibros(): void {
  libros.forEach((libro) => {
    console.log(
      "ID: " + libro.id +
      ", Título: " + libro.titulo +
      ", Autor: " + libro.autor +
      ", Disponible: " + libro.disponible
    );
  });
}