import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ApiService } from '../../../shared/services/api/api.service';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-markercapa',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './markercapa.component.html',
  styleUrl: './markercapa.component.css',
})
export class MarkercapaComponent {
  capaFields: any;
  capaEntries: any[] = [];
  capaIds: any[] = [];
  constructor(
    private localStorageService: LocalStorageService,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.capaFields = this.localStorageService.getItem('cqccapaFields');
    this.capaIds = this.localStorageService.getItem('incorrectEntries') ?? [];
  }
  onSubmit() {
    console.log(this.capaEntries);
    const hasEmptyEntries = this.capaEntries.some((entry) => entry === '');
    if (this.capaEntries.length == this.capaIds.length && !hasEmptyEntries) {
      this.capaIds.forEach((id, index) => {
        this.apiService
          .updateData(
            id,
            { CAPA: this.capaEntries[index] },
            CQCAC.API_URL + CQCAC.Marker
          )
          .subscribe((response) => {});
      });

      this.localStorageService.removeItem('cqccapaFields');
      this.localStorageService.removeItem('incorrectEntries');
      this.notificationService.success('Good job!', 'Success', 1000);
      this.router.navigate(['/cqc/marker/report']);
    } else {
      this.notificationService.info(
        'Incomplete CAPA',
        'Please fill all CAPA fields'
      );
    }
  }
}
