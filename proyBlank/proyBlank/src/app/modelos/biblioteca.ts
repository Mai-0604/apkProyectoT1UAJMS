// Datos que devuelve el backend (Spring Boot)

// POST /usuarios/login
export interface LoginRequest {
  login: string;
  passwd: string;
}

export interface LoginResponse {
  fecha: string;
  cedula: string | null;
  user: string; // nombre y apellidos
  token: string;
  username: string; // login
}

// GET /usuarios/mis-prestamos (una fila por préstamo)
export interface PrestamoFila {
  codp: number;
  fecha: string;
  estudiante: string;
  ci: number;
  fini: string;
  ffin: string;
  tipopres: number; // 1 = Domicilio, 2 = Sala
  estado: number; // 1 = activo, 0 = anulado
  pendientes: number; // libros que aún no se devolvieron
}

// Un libro (ejemplar) dentro del préstamo
export interface DetalleEjemplar {
  codinv: number;
  titulo: string;
  estado: number; // 1 = prestado, 0 = devuelto
}

// GET /usuarios/mis-prestamos/{codp}
export interface PrestamoDetalle {
  codp: number;
  fecha: string;
  fini: string;
  ffin: string;
  tipopres: number;
  estado: number;
  ci: number;
  estudiante: string;
  login: string; // bibliotecario que registró el préstamo
  ejemplares: DetalleEjemplar[];
}

// GET /usuarios/mis-prestamos/libros/{codinv}
export interface Libro {
  codinv: number;
  codt: number;
  titulo: string;
  autores: string | null;
  editorial: string;
  fecha: string | null;
  area: string;
  tipo: string | null;
  isbn: string | null;
  edicion: number | null;
}

export function nombreTipoPrestamo(tipopres: number): string {
  return tipopres === 2 ? 'Sala' : 'Domicilio';
}
