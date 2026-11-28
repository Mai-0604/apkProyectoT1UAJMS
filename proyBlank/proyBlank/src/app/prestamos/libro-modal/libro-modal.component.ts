import { Component, Input, OnInit, inject, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonSpinner,
  ModalController,
} from '@ionic/angular';
import { Prestamos } from '../../servicios/prestamos';
import { Libro } from '../../modelos/biblioteca';

// Modal 2: datos básicos del libro (texto) de un ejemplar del préstamo
@Component({
  selector: 'app-libro-modal',
  templateUrl: 'libro-modal.component.html',
  styleUrls: ['libro-modal.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonSpinner],
})
export class LibroModalComponent implements OnInit {
  @Input() codinv!: number;
  @Input() estado = 1; // 1 = prestado, 0 = devuelto

  private prestamosService = inject(Prestamos);
  private modalCtrl = inject(ModalController);

  libro = signal<Libro | null>(null);
  error = signal('');

  ngOnInit() {
    this.prestamosService.libro(this.codinv).subscribe({
      next: (data) => this.libro.set(data),
      error: () => this.error.set('No se pudo obtener los datos del libro.'),
    });
  }

  cerrar() {
    this.modalCtrl.dismiss();
  }
}
