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
  selector: 'app-red-tag-audit-schedule',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './red-tag-audit-schedule.component.html',
  styleUrl: './red-tag-audit-schedule.component.css',
})
export class RedTagAuditScheduleComponent {
  form: FormGroup;
  datas: any[] = [];
  isEditMode: boolean = false;
  editingDataId: string | null = null;
  facilities: any = [];
  departments: any = [];
  endPoint = EXP.API_URL + EXP.AURedTagAuditSchedule;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
      facilityId: ['', Validators.required],
      departmentId: ['', Validators.required],
      scheduledDate: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    const savedFilters = localStorage.getItem('auRedScheduleForm');
    if (savedFilters) {
      this.form.patchValue(JSON.parse(savedFilters));
      const { facilityId, departmentId } = this.form.value;

      this.fetchDatas('departments');
      this.fetchDatas('schedules');
    }

    // Subscribe to form changes and save them
    this.form.valueChanges.subscribe((values) => {
      localStorage.setItem('auRedScheduleForm', JSON.stringify(values));
    });
    this.fetchDatas('facilities');
    this.localStorage.setItem('secNow', 'redTag');
  }

  fetchDatas(sec: string): void {
    let endPoint = this.endPoint;
    const { facilityId, departmentId } = this.form.value;
    this.localStorage.setItem('AUDepartmentID', departmentId);

    let query = '';
    switch (sec) {
      case 'facilities':
        endPoint = EXP.API_URL + EXP.AUFacility;
        break;
      case 'departments':
        endPoint = EXP.API_URL + EXP.AUDepartment;
        query = `?facilityId=${facilityId}`;

        break;
      case 'schedules':
        query = `?facilityId=${facilityId}&departmentId=${departmentId}`;
        break;
    }
    this.apiService.getDatasByFilter(query, endPoint).subscribe((response) => {
      switch (sec) {
        case 'facilities':
          this.facilities = response.result || [];
          break;
        case 'departments':
          this.departments = response.result || [];
          break;
        case 'schedules':
          this.datas = response.result || [];
          break;
      }
    });
  }

  onEdit(data: any): void {
    this.isEditMode = true;
    this.editingDataId = data.id;
    this.form.patchValue({
      title: data?.title,
      facilityId: data?.facilityId,
      departmentId: data?.departmentId,
      scheduledDate: data?.scheduledDate,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;

    if (this.isEditMode && this.editingDataId) {
      // Update existing
      formData.updatedBy = this.localStorage.getItem('currentEmpId');

      this.apiService
        .updateData(Number(this.editingDataId), formData, this.endPoint)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchDatas('schedules');
              this.notificationService.info('Success', 'Updated Successfully');
              // this.resetForm();
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    } else {
      // Create new
      formData.scheduledBy = this.localStorage.getItem('currentEmpId');
      formData.createdBy = this.localStorage.getItem('currentEmpId');
      this.apiService.addData(formData, this.endPoint).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.datas.push(response?.result);
            this.notificationService.info('Success', 'Added Successfully');
            // this.resetForm();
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
