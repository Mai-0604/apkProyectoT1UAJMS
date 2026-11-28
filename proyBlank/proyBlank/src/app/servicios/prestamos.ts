import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Libro, PrestamoDetalle, PrestamoFila } from '../modelos/biblioteca';

// Préstamos del usuario conectado (el token lo agrega el interceptor)
@Injectable({ providedIn: 'root' })
export class Prestamos {
  private http = inject(HttpClient);
  private urlApi = `${environment.enlace_backend}/usuarios/mis-prestamos`;

  listar(): Observable<PrestamoFila[]> {
    return this.http.get<PrestamoFila[]>(this.urlApi);
  }

  detalle(codp: number): Observable<PrestamoDetalle> {
    return this.http.get<PrestamoDetalle>(`${this.urlApi}/${codp}`);
  }

  libro(codinv: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.urlApi}/libros/${codinv}`);
  }
}
