import { Injectable } from '@angular/core';
import { ApiService } from '../../shared/services/api/api.service';

@Injectable({
  providedIn: 'root',
})
export class CustomApiService extends ApiService {}
