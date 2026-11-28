import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  ModalController,
  ViewWillEnter,
  RefresherCustomEvent,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { logOutOutline, bookOutline, chevronForward } from 'ionicons/icons';
import { Auth } from '../servicios/auth';
import { Prestamos } from '../servicios/prestamos';
import { PrestamoFila, nombreTipoPrestamo } from '../modelos/biblioteca';
import { PrestamoModalComponent } from './prestamo-modal/prestamo-modal.component';

@Component({
  selector: 'app-prestamos',
  templateUrl: 'prestamos.page.html',
  styleUrls: ['prestamos.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonSpinner,
    IonRefresher,
    IonRefresherContent,
  ],
})
export class PrestamosPage implements ViewWillEnter {
  private auth = inject(Auth);
  private prestamosService = inject(Prestamos);
  private modalCtrl = inject(ModalController);
  private router = inject(Router);

  usuario = this.auth.getUsuario();
  prestamos = signal<PrestamoFila[]>([]);
  cargando = signal(false);
  error = signal('');
  tipo = nombreTipoPrestamo;

  constructor() {
    addIcons({ logOutOutline, bookOutline, chevronForward });
  }

  ionViewWillEnter() {
    this.usuario = this.auth.getUsuario();
    this.cargar();
  }

  cargar(refresher?: RefresherCustomEvent) {
    this.error.set('');
    if (!refresher) this.cargando.set(true);
    this.prestamosService.listar().subscribe({
      next: (data) => {
        this.prestamos.set(data ?? []);
        this.cargando.set(false);
        refresher?.target.complete();
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        refresher?.target.complete();
        this.error.set(
          err.status === 0 ? 'No se pudo conectar con el servidor.' : 'Error al obtener los préstamos.',
        );
      },
    });
  }

  // Modal 1: datos del préstamo (y sus libros)
  async verPrestamo(prestamo: PrestamoFila) {
    const modal = await this.modalCtrl.create({
      component: PrestamoModalComponent,
      componentProps: { codp: prestamo.codp },
    });
    await modal.present();
  }

  salir() {
    this.auth.logout();
    this.prestamos.set([]);
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
