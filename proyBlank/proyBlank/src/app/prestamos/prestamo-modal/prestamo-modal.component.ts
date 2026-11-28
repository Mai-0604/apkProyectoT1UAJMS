import { Component, Input, OnInit, inject, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonSpinner,
  ModalController,
} from '@ionic/angular';
import { Prestamos } from '../../servicios/prestamos';
import { DetalleEjemplar, PrestamoDetalle, nombreTipoPrestamo } from '../../modelos/biblioteca';
import { LibroModalComponent } from '../libro-modal/libro-modal.component';

@Component({
  selector: 'app-prestamo-modal',
  templateUrl: 'prestamo-modal.component.html',
  styleUrls: ['prestamo-modal.component.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    IonSpinner,
  ],
})
export class PrestamoModalComponent implements OnInit {
  @Input() codp!: number;

  private prestamosService = inject(Prestamos);
  private modalCtrl = inject(ModalController);

  prestamo = signal<PrestamoDetalle | null>(null);
  error = signal('');
  tipo = nombreTipoPrestamo;

  ngOnInit() {
    this.prestamosService.detalle(this.codp).subscribe({
      next: (data) => this.prestamo.set(data),
      error: () => this.error.set('No se pudo obtener el detalle del préstamo.'),
    });
  }

  // Modal 2: datos básicos del libro seleccionado
  async verLibro(ejemplar: DetalleEjemplar) {
    const modal = await this.modalCtrl.create({
      component: LibroModalComponent,
      componentProps: { codinv: ejemplar.codinv, estado: ejemplar.estado },
    });
    await modal.present();
  }

  cerrar() {
    this.modalCtrl.dismiss();
  }
}
