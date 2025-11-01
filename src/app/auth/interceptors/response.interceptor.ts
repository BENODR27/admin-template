import {
  HttpEvent,
  HttpEventType,
  HttpHandlerFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoadingService } from '../../shared/services/Loading/loading.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { NotificationService } from '../../shared/services/notification/notification.service';
import { HttpClient } from '@angular/common/http'; // Inject HttpClient for making HTTP requests
import { ApiService } from '../../shared/services/api/api.service';
import { LocalStorageService } from '../../shared/services/local-storage/local-storage.service';
import { AUTH_API_CONSTANTS } from '../constants/auth-api.constants';

export function ResponseInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const loadingService = inject(LoadingService);
  const authService = inject(AuthService);
  const apiService = inject(ApiService);
  const notificationService = inject(NotificationService);
  const httpClient = inject(HttpClient);
  const storage = inject(LocalStorageService);
  // Power Automate endpoint URL

  let errorLogged = false; // Flag to track if the error has been logged

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event.type === HttpEventType.Response) {
          loadingService.hide();
          console.log(req.url, 'returned a response with status', event.status);
        }
      },
      error: (error) => {
        console.log('ierror');
        console.log(error?.message);

        // Send a notification about the session timeout

        console.error(`API request failed with status ${error.status}`);

        // Log out the user and hide loading service
        if (error.status == 403) {
          notificationService.info('UnAuthorized', 'Please Login Again', 4000);
          authService.logout();
        } else if (error.status == 404) {
          notificationService.info('Failed', error?.message || '', 4000);
        } else if (!errorLogged) {
          errorLogged = true; // Set the flag to true to prevent multiple calls
          // const jordanTime = new Date();
          // apiService
          //   .addData(
          //     {
          //       message: error?.message ?? JSON.stringify(error),
          //       empCode: storage.getItem('currentEmpId') ?? null,
          //       facilty: storage.getItem('selectedFacility') ?? null,
          //       createdAt: jordanTime,
          //     },
          //     AUTH_API_CONSTANTS.WU_API_URL + AUTH_API_CONSTANTS.ERROR_LOG
          //   )
          //   .subscribe((response) => {
          //     console.log('Error logged successfully:', response);
          //     notificationService.error(
          //       ` Something Went Wrong - Reported to Admin Try After Some Time`,
          //       error.message,
          //       3000
          //     );
          //   });
          notificationService.error(
            ` Something Went Wrong - Reported to Admin Try After Some Time`,
            error.message,
            3000
          );
        }

        loadingService.hide();
      },
    })
  );
}
