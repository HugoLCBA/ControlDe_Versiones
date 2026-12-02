interface Libro {
  id: number;
  titulo: string;
  autor: string;
  categoria: string;
  disponible: boolean;
}

const LIMITE_PRESTAMOS = 3;

const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", categoria: "Fantasía", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", categoria: "Ciencia ficción", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", categoria: "Distopía", disponible: false }
];

let prestamosActivos = 0;

// ALUMNO 1: Mostrar todos los libros
function mostrarLibros(): void {
  // Tu código aquí
}

// ALUMNO 2: Buscar libros por título o autor (y opcionalmente por categoría)
function buscarLibro(termino: string, categoria?: string): Libro[] {
  const terminoNormalizado = termino.trim().toLowerCase();

  return libros.filter(libro => {
    const coincideTexto =
      libro.titulo.toLowerCase().includes(terminoNormalizado) ||
      libro.autor.toLowerCase().includes(terminoNormalizado);

    const coincideCategoria =
      categoria === undefined ||
      libro.categoria.toLowerCase() === categoria.trim().toLowerCase();

    return coincideTexto && coincideCategoria;
  });
}

// ALUMNO 3: Prestar un libro
function prestarLibro(id: number): void {
  // Tu código aquí
}

// ALUMNO 4: Devolver un libro
function devolverLibro(id: number): void {
  // Tu código aquí
}