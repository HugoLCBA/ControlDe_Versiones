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
  // Tu código aquí
}

// ALUMNO 2: Buscar un libro por su título
function buscarLibro(titulo: string): Libro | undefined {
  return libros.find(libro => libro.titulo.toLowerCase() === titulo.toLowerCase());
}

// ALUMNO 3: Prestar un libro
function prestarLibro(id: number): void {
  // Tu código aquí
}

// ALUMNO 4: Devolver un libro
function devolverLibro(id: number): void {
  // Tu código aquí
}

