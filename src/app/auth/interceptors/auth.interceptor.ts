import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHandlerFn,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AUTH_API_CONSTANTS as AAC } from '../constants/auth-api.constants';
import { inject } from '@angular/core';
import { LocalStorageService } from '../../shared/services/local-storage/local-storage.service';
import { LoadingService } from '../../shared/services/Loading/loading.service';

export function AuthInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const loadingService = inject(LoadingService);
  loadingService.show();

  const localStorageService = inject(LocalStorageService);
  const token = localStorageService.getItem('token');
  const excludedUrls = [AAC.login, AAC.register];
  if (token && !excludedUrls.some((url) => req.url.includes(url))) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  return next(req);
}
