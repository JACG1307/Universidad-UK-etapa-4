import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Messaging } from '@nativescript/firebase-messaging';
import { ToastDuration, Toasty } from '@triniwiz/nativescript-toasty';
import { isAndroid, Utils } from '@nativescript/core';

@Component({
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'app-push-toast',
  templateUrl: './push-toast.component.html'
})
export class PushToastComponent implements OnInit {
  // AQUÍ SE MOSTRARÁ EL TOKEN DE FIREBASE DE TU APP
  public firebaseToken: string = 'Toca "Obtener Token de Firebase" para leerlo...';
  public ultimaNotificacion: string = 'Sin notificaciones entrantes todavía.';

  private msg: Messaging = new Messaging();

  ngOnInit(): void {
    this.escucharNotificacionesEntrantes();
  }

  public async obtenerTokenFirebase(): Promise<void> {
    try {
      await this.msg.requestPermission();
      const token = await this.msg.getToken();

      if (token) {
        this.firebaseToken = token;
        this.mostrarToast('Token de Firebase obtenido');
      } else {
        this.firebaseToken = 'No se obtuvo token. Revisa google-services.json en App_Resources/Android.';
        this.mostrarToast('No se obtuvo token de Firebase');
      }
    } catch (error) {
      this.firebaseToken = 'Error al obtener token: ' + String(error);
      this.mostrarToast('Error al consultar Firebase');
    }
  }

  private escucharNotificacionesEntrantes(): void {
    try {
      this.msg.onMessage((message: any) => {
        const titulo = message?.notification?.title || 'Notificación Push';
        const cuerpo = message?.notification?.body || message?.data?.mensaje || 'Mensaje recibido';
        const texto = `${titulo}: ${cuerpo}`;

        this.ultimaNotificacion = texto;
        this.mostrarToast(texto);
      });
    } catch (error) {
      console.log('Error al registrar listener de Firebase:', error);
    }
  }

  public mostrarToast(mensaje: string): void {
    try {
      const toast = new Toasty({ text: mensaje, duration: ToastDuration.LONG });
      toast.show();
    } catch (_err) {
      if (isAndroid) {
        const context = Utils.android.getApplicationContext();
        android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_LONG).show();
      }
    }
  }
}