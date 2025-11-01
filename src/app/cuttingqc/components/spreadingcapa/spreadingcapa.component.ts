import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ApiService } from '../../../shared/services/api/api.service';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-spreadingcapa',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './spreadingcapa.component.html',
  styleUrl: './spreadingcapa.component.css',
})
export class SpreadingcapaComponent {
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
    const hasEmptyEntries = this.capaEntries.some((entry) => entry === '');

    if (this.capaEntries.length == this.capaIds.length && !hasEmptyEntries) {
      this.capaIds.forEach((id, index) => {
        this.apiService
          .updateData(
            id,
            { CAPA: this.capaEntries[index] },
            CQCAC.API_URL + CQCAC.Spreading
          )
          .subscribe((response) => {});
      });
      this.localStorageService.removeItem('cqccapaFields');
      this.localStorageService.removeItem('incorrectEntries');
      this.notificationService.success('Good job!', 'Success', 1000);
      this.router.navigate(['/cqc/spreading/report']);
    } else {
      this.notificationService.info(
        'Incomplete CAPA',
        'Please fill all CAPA fields'
      );
    }
  }
}
