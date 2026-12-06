import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptFormsModule } from '@nativescript/angular';
import * as SocialShare from '@nativescript/social-share';

@Component({
  standalone: true,
  imports: [CommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'app-share-text',
  templateUrl: './share-text.component.html'
})
export class ShareTextComponent {
  // AQUÍ PUEDES ESCRIBIR EL TEXTO INICIAL A COMPARTIR
  public textoACompartir: string = 'Hola, compartiendo texto desde NativeScript con Angular.';

  public compartirTexto(): void {
    const textoLimpio = (this.textoACompartir || '').trim();
    if (!textoLimpio) {
      return;
    }

    SocialShare.shareText(textoLimpio, 'Compartir texto');
  }
}