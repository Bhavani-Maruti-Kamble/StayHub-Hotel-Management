import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // ✅ modern replacement
import { provideRouter } from '@angular/router'; // ✅ add router support
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { routes } from './app/app.routes'; // your routes file

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideHttpClient(), // ✅ use this instead of HttpClientModule
    provideRouter(routes)  // ✅ add router with reload support
  ]
})
.catch((err) => console.error(err));
