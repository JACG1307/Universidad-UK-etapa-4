import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleMap, Marker } from '@nativescript/google-maps';

@Component({
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'app-maps',
  templateUrl: './maps.component.html'
})
export class MapsComponent {
  // AQUÍ VA TU LLAVE DE GOOGLE MAPS (la misma que copiaste de Android key en Google Cloud)
  public googleMapsApiKey: string = 'TU_LLAVE_DE_GOOGLE_MAPS_AQUI';

  // AQUÍ PUEDES CAMBIAR LA LATITUD Y LONGITUD INICIALES DEL MAPA
  public latitud: number = 19.2637;
  public longitud: number = -98.8976;
  public zoom: number = 15;

  private mapa: GoogleMap | null = null;

  public onMapReady(event: any): void {
    this.mapa = event.map;
    if (!this.mapa) {
      return;
    }

    this.colocarMarker(
      this.latitud,
      this.longitud,
      'Marcador Principal', // AQUÍ VA EL TÍTULO DE TU MARCADOR
      'Ubicación marcada en Google Maps' // AQUÍ VA LA DESCRIPCIÓN DEL MARCADOR
    );
  }

  public colocarMarker(lat: number, lng: number, titulo: string, descripcion: string): void {
    if (!this.mapa) {
      return;
    }

    const marker = new Marker();
    marker.position = { lat, lng };
    marker.title = titulo;
    marker.snippet = descripcion;
    marker.userData = { index: Date.now() };

    this.mapa.addMarker(marker);
  }

  public agregarOtroMarker(): void {
    // AQUÍ PUEDES CAMBIAR LAS COORDENADAS DEL SEGUNDO MARCADOR
    this.colocarMarker(
      this.latitud + 0.002,
      this.longitud + 0.002,
      'Segundo Marcador',
      'Marcador agregado con el botón'
    );
  }
}