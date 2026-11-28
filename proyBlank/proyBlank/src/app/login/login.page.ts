import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { IonContent, IonInput, IonButton, IonSpinner, IonHeader, IonToolbar, IonTitle } from '@ionic/angular';
import { Auth } from '../servicios/auth';

@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss'],
  imports: [FormsModule, IonContent, IonInput, IonButton, IonSpinner, IonHeader, IonToolbar, IonTitle],
})
export class LoginPage {
  private auth = inject(Auth);
  private router = inject(Router);

  usuario = '';
  clave = '';
  cargando = signal(false);
  error = signal('');

  ingresar() {
    this.error.set('');
    if (!this.usuario.trim() || !this.clave) {
      this.error.set('Ingrese el usuario y el password.');
      return;
    }
    this.cargando.set(true);
    this.auth.login({ login: this.usuario.trim(), passwd: this.clave }).subscribe({
      next: () => {
        this.cargando.set(false);
        this.clave = '';
        this.router.navigate(['/prestamos'], { replaceUrl: true });
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        if (err.status === 0) {
          this.error.set('No se pudo conectar con el servidor.');
        } else if (err.status === 401) {
          this.error.set('Usuario o password incorrectos.');
        } else {
          this.error.set(err.error?.message ?? 'Error al iniciar sesión.');
        }
      },
    });
  }

  cancelar() {
    this.usuario = '';
    this.clave = '';
    this.error.set('');
  }
}
