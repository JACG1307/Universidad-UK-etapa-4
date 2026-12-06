import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule,
  RouterExtensions,
} from '@nativescript/angular';
import {
  DrawerTransitionBase,
  RadSideDrawer,
  SlideInOnTopTransition,
} from 'nativescript-ui-sidedrawer';
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular';
import { filter } from 'rxjs/operators';
import { Application, isAndroid } from '@nativescript/core';

import { PushToastComponent } from './components/push-toast/push-toast.component';
import { ShareTextComponent } from './components/share-text/share-text.component';
import { CameraShareComponent } from './components/camera-share/camera-share.component';
import { MapsComponent } from './components/maps/maps.component';

@Component({
  selector: 'ns-app',
  standalone: true,
  imports: [
    CommonModule,
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    NativeScriptUISideDrawerModule,
    PushToastComponent,
    ShareTextComponent,
    CameraShareComponent,
    MapsComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: 'app.component.html',
})
export class AppComponent implements OnInit {
  private _activatedUrl: string;
  private _sideDrawerTransition: DrawerTransitionBase;
  public drawerIconRes = 'res://ic_tasks_menu';
  public androidPlatformLabel = '';

  constructor(private router: Router, private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this._activatedUrl = '/tasks/inicio';
    this._sideDrawerTransition = new SlideInOnTopTransition();

    if (isAndroid) {
      this.androidPlatformLabel = 'Android';
    }

    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => (this._activatedUrl = event.urlAfterRedirects));
  }

  get sideDrawerTransition(): DrawerTransitionBase {
    return this._sideDrawerTransition;
  }

  public isComponentSelected(url: string): boolean {
    return this._activatedUrl === url || this._activatedUrl.startsWith(url + '/');
  }

  public onNavItemTap(navItemRoute: string): void {
    this.routerExtensions.navigate([navItemRoute], {
      transition: {
        name: 'fade',
      },
    });

    const sideDrawer = <RadSideDrawer>Application.getRootView();
    if (sideDrawer && sideDrawer.closeDrawer) {
      sideDrawer.closeDrawer();
    }
  }
}
