import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes'; // 👈 importe depuis TON fichier

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // 👈 routes = tableau défini dans app.routes.ts
    provideHttpClient()
  ]
};
