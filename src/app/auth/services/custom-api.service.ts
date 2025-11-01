import { Injectable } from '@angular/core';
import { ApiService } from '../../shared/services/api/api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomApiService extends ApiService {
  login(reqParams: any, apiUrl: string): Observable<any> {
    return this.httpService.post<any>(`${apiUrl}/login`, reqParams);
  }
}
