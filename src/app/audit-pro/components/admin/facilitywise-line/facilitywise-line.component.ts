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
  selector: 'app-facilitywise-line',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './facilitywise-line.component.html',
  styleUrl: './facilitywise-line.component.css',
})
export class FacilitywiseLineComponent {
  form: FormGroup;
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  facilityId: number | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
    });

    this.facilityId = this.localStorage.getItem('AUFacilityID') ?? null;
  }

  ngOnInit(): void {
    this.fetchDatas();
    // this.datas = [
    //   { id: 1, name: 'SH1', status: true },
    //   { id: 2, name: 'SH2', status: true },
    // ];
  }

  fetchDatas(): void {
    const queryParams = `?facilityId=${this.facilityId}`;

    this.apiService
      .getDatasByFilter(queryParams, EXP.API_URL + EXP.AULine)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTeamId = taskType.id;
    this.form.patchValue({
      name: taskType.name,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.facilityId = this.facilityId;

    if (this.isEditMode && this.editingTeamId) {
      // Update existing task type
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          EXP.API_URL + EXP.AULine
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
      formData.facilityId = this.facilityId; // Add facilityId to the form data
      this.apiService.addData(formData, EXP.API_URL + EXP.AULine).subscribe({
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
    this.editingTeamId = null;
  }
}
