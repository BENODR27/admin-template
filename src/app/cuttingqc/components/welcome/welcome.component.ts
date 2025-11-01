import { Component } from '@angular/core';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ApiService } from '../../../shared/services/api/api.service';
import Swal from 'sweetalert2';
import { CustomApiService } from '../../services/custom-api.service';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  form: FormGroup; // Reactive form instance
  facilities: any = {};

  constructor(
    private cusApiService: CustomApiService,
    private localStorageService: LocalStorageService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.fetchFacilities();
    this.form = this.formBuilder.group({
      facility: ['', Validators.required],
    });
  }
  fetchFacilities(): void {
    this.cusApiService
      .getDatas(CQCAC.API_URL + CQCAC.ProductionFactoryLine)
      .subscribe((response) => {
        if (response.result.length > 0) {
          const facilitiesMap = new Map<string, string[]>();

          response.result.forEach((item: any) => {
            if (!facilitiesMap.has(item.Facility)) {
              facilitiesMap.set(item.Facility, []);
            }
            facilitiesMap.get(item.Facility)?.push(item.Line);
          });

          const facilitiesObject = Object.fromEntries(facilitiesMap);
          this.facilities = facilitiesObject;
        } else {
        }
      });
  }
  getFacilities(): any {
    return Object.keys(this.facilities).sort();
  }
  onSubmit(page: string) {
    this.localStorageService.setItem(
      'cqcFacility',
      this.form.get('facility')?.value
    );
    if (page === 'marker') {
      this.router.navigate(['/cqc/marker']);
    } else {
      this.router.navigate(['/cqc/spreading']);
    }
  }
}
