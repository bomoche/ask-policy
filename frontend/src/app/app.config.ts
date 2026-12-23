import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { AskApi } from './features/ask/data/ask.api';
import { MockAskApi } from './features/ask/data/mock-ask.api';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Swap for the real HTTP version once the backend exists. Nothing else in the app changes.
    { provide: AskApi, useClass: MockAskApi },
  ],
};
