interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
  categoria: String
}

const LIMITE_PRESTAMOS = 5;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true, categoria: "Fantasía" },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true, categoria: "Ciencia ficción" },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false, categoria: "Distopía" }
];

let prestamosActivos = 0;

// ALUMNO 1: Mostrar todos los libros
function mostrarLibros(): void {
  libros.forEach((libro) => {
    console.log(
      "ID: " + libro.id +
      ", Título: " + libro.titulo +
      ", Autor: " + libro.autor +
      ", Disponible: " + libro.disponible +
      ", Categoría: " + libro.categoria
    );
  });
}

// ALUMNO 2: Buscar un libro por su título
function buscarLibro(titulo: string): Libro | undefined {
  return libros.find(libro => libro.titulo.toLowerCase() === titulo.toLowerCase());
}

// ALUMNO 3: Prestar un libro
function prestarLibro(id: number): void {
  const libro = libros.find(l => l.id === id);

  if (!libro) {
    console.log(`Error: no existe ningún libro con ID ${id}.`);
    return;
  }

  if (!libro.disponible) {
    console.log(`Error: el libro "${libro.titulo}" no está disponible porque ya está prestado.`);
    return;
  }

  if (prestamosActivos >= LIMITE_PRESTAMOS) {
    console.log(`Error: no puedes prestar "${libro.titulo}" porque has alcanzado el límite de ${LIMITE_PRESTAMOS} préstamos.`);
    return;
  }

  libro.disponible = false;
  prestamosActivos++;
  console.log(`Has prestado "${libro.titulo}".`);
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

  console.log(`Has devuelto "${libro.titulo}".`);
  console.log(`Préstamos activos: ${prestamosActivos}.`);
}