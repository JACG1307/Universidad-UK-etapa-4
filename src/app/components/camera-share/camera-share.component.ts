import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { requestPermissions, takePicture } from '@nativescript/camera';
import { ImageSource } from '@nativescript/core';
import * as SocialShare from '@nativescript/social-share';

@Component({
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'app-camera-share',
  templateUrl: './camera-share.component.html'
})
export class CameraShareComponent {
  public fotoTomada: ImageSource | null = null;
  public mensajeEstado: string = 'Toca "Tomar Foto" para abrir la cámara.';

  public async tomarFoto(): Promise<void> {
    try {
      await requestPermissions();

      const asset = await takePicture({
        width: 1080,
        height: 1080,
        keepAspectRatio: true,
        saveToGallery: true
      });

      if (!asset) {
        this.mensajeEstado = 'Captura cancelada.';
        return;
      }

      this.fotoTomada = await ImageSource.fromAsset(asset);
      this.mensajeEstado = 'Foto tomada y lista para compartir.';
    } catch (error) {
      this.mensajeEstado = 'Error al usar la cámara: ' + String(error);
    }
  }

  public async compartirFotoTomada(): Promise<void> {
    if (!this.fotoTomada) {
      this.mensajeEstado = 'Primero toma una foto con la cámara.';
      return;
    }

    try {
      await SocialShare.shareImage(this.fotoTomada, 'Compartir fotografía tomada');
      this.mensajeEstado = 'Abriendo menú para compartir foto...';
    } catch (error) {
      this.mensajeEstado = 'Error al compartir foto: ' + String(error);
    }
  }

  public async compartirImagenDesdeAssets(): Promise<void> {
    try {
      const imagen = await ImageSource.fromFile('~/assets/icon.png');
      if (imagen) {
        await SocialShare.shareImage(imagen, 'Compartir imagen');
      }
    } catch (error) {
      this.mensajeEstado = 'No se pudo compartir la imagen: ' + String(error);
    }
  }
}
