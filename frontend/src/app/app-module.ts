import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './root-modules/layout/header/header';
import { Layout } from './root-modules/layout/layout';
import { Login } from './root-modules/login/login';
import { SharedModule } from './shared/shared-module/shared-module';

@NgModule({
  declarations: [
    App,
    Login,
    Layout,
    Header
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App]
})
export class AppModule { }
