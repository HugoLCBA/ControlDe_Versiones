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
  // Tu código aquí
}

// ALUMNO 3: Prestar un libro
function prestarLibro(id: number): void {
  // Tu código aquí
}

// ALUMNO 4: Devolver un libro
function devolverLibro(id: number): void {
  const libro = libros.find(l => l.id === id);

  if (!libro) {
    console.log(`No existe ningún libro con ID ${id}.`);
    return;
  }

  if (libro.disponible) {
    console.log(`El libro "${libro.titulo}" no está prestado.`);
    return;
  }

  libro.disponible = true;

  if (prestamosActivos > 0) {
    prestamosActivos--;
  }

  console.log(`Has devuelto "${libro.titulo}". Préstamos activos: ${prestamosActivos}.`);
}