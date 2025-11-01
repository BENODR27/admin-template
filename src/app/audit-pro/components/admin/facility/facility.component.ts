import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../../../../shared/services/api/api.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
@Component({
  selector: 'app-facility',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './facility.component.html',
  styleUrl: './facility.component.css',
})
export class FacilityComponent {
  form: FormGroup;
  datas: any[] = [];
  isEditMode: boolean = false;
  editingDataId: string | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.fetchDatas();
    // this.datas = [
    //   { id: 1, name: 'CF1', status: true },
    //   { id: 2, name: 'CF2', status: true },
    // ];
  }

  fetchDatas(): void {
    this.apiService
      .getDatas(EXP.API_URL + EXP.AUFacility)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingDataId = taskType.id;
    this.form.patchValue({
      name: taskType.name,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;

    if (this.isEditMode && this.editingDataId) {
      // Update existing task type
      this.apiService
        .updateData(
          Number(this.editingDataId),
          formData,
          EXP.API_URL + EXP.AUFacility
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchDatas();
              this.notificationService.info('Success', 'Updated Successfully');
              this.resetForm();
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    } else {
      // Create new task type
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AUFacility)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchDatas();
              this.notificationService.info('Success', 'Added Successfully');
              this.resetForm();
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    }
  }

  resetForm(): void {
    this.form.reset();
    this.isEditMode = false;
    this.editingDataId = null;
  }
}
