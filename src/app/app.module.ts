import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
  NativeScriptRouterModule,
  NSLocationStrategy,
  NSRouteReuseStrategy
} from '@nativescript/angular';
import { RouteReuseStrategy } from '@angular/router';

import { AppComponent } from './app.component';
import { PushToastComponent } from './components/push-toast/push-toast.component';
import { ShareTextComponent } from './components/share-text/share-text.component';
import { CameraShareComponent } from './components/camera-share/camera-share.component';
import { MapsComponent } from './components/maps/maps.component';

@NgModule({
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    NativeScriptRouterModule.forRoot([]),
    AppComponent,
    PushToastComponent,
    ShareTextComponent,
    CameraShareComponent,
    MapsComponent
  ],
  providers: [
    { provide: LocationStrategy, useClass: NSLocationStrategy },
    { provide: RouteReuseStrategy, useClass: NSRouteReuseStrategy }
  ],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
