// src/app/app.config.ts
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { interceptorInterceptor } from './interceptors/interceptor.interceptor';

export const appConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([
        interceptorInterceptor
      ])
    )
  ]
};
