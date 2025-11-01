import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../../../../shared/services/api/api.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
import { ViewUserMappedComponent } from '../../view-user-mapped/view-user-mapped.component';
import { TreeNode } from 'primeng/api';
import { S_CONSTANTS } from '../../../../shared/constants/s-constants';
import { OrganizationChart } from 'primeng/organizationchart';

@Component({
  selector: 'app-audit',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    ViewUserMappedComponent,
    OrganizationChart,
  ],
  templateUrl: './audit.component.html',
  styleUrl: './audit.component.css',
})
export class AuditComponent {
  usersData: TreeNode[] = [];
  selectedNodes!: TreeNode[];

  form: FormGroup;
  datas: any;
  audits: any;
  teamId: any = null;
  lineId: number | null = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  endPoint = EXP.API_URL + EXP.AU6SAuditSchedule;
  scheduleId: any;
  schedule: any;
  subLocations: any;
  totalScore: number = 0;
  percentage: number = 0;
  data: TreeNode[] = [];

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

    this.scheduleId = this.localStorage.getItem('AU6SScheduleID');
  }

  ngOnInit(): void {
    this.fetchData();
    // this.lineId = this.localStorage.getItem('AUselectedLine') ?? null;
    // if (this.lineId) {
    //   this.fetchAudits();
    // }
  }

  calculateTotals() {
    if (!this?.audits || this?.audits?.length === 0) {
      this.totalScore = 0;
      this.percentage = 0;
      return;
    }

    const audits = this?.audits;

    // Sum of all netScores
    this.totalScore = audits.reduce(
      (sum: any, audit: any) => sum + (audit.netScore || 0),
      0
    );

    // Total possible score = number of audits * 6
    const totalPossible = audits.length * 6;

    // Percentage
    this.percentage = (this.totalScore / totalPossible) * 100;
  }
  fetchAudits(): void {
    this.localStorage.setItem('AUselectedLine', this.lineId);
    let query = `?scheduleId=${this.scheduleId}`;
    if (this.lineId && this.datas?.department?.isLineWiseAudit) {
      query = query + `&lineId=${this.lineId}`;
    }

    this.apiService
      .getDatasByFilter(query, EXP.API_URL + EXP.AU6SAudit)
      .subscribe((response) => {
        this.audits = response?.result || [];
        this.calculateTotals();
      });
  }
  fetchData(): void {
    this.apiService
      .getDataById(this.scheduleId, this.endPoint)
      .subscribe((response) => {
        this.datas = response?.result || [];
        this.datas?.department?.isLineWiseAudit ? '' : this.fetchAudits();
        this.fetchUSERS();

        this.calculateTotals();
      });
  }
  onLocationSelect(data: any) {
    this.subLocations = data?.subLocations ?? [];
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
    formData.scheduleId = this.scheduleId;

    if (this.isEditMode && this.editingTeamId) {
      // Update existing task type
      this.apiService
        .updateData(Number(this.editingTeamId), formData, this.endPoint)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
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
      formData.scheduleId = this.scheduleId; // Add depId to the form data
      this.apiService.addData(formData, this.endPoint).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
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
  fetchUSERS(): void {
    console.log(this.datas?.department?.id);
    this.apiService
      .getDatas(
        EXP.API_URL +
          EXP.AUUserMapping +
          `?departmentId=${this.datas?.department?.id}`
      )
      .subscribe((response) => {
        response?.status == 200
          ? (this.usersData = response?.result ?? [])
          : '';
      });
  }

  closeSchedule() {
    this.fetchUSERS();

    let reqParams = {
      finalResult: this.usersData,
      status: 'Completed',
    };
    console.log(reqParams);
    this.apiService
      .updateData(this.scheduleId, reqParams, this.endPoint)
      .subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.fetchData();
            this.notificationService.info('Success', 'Audit Schedule Closed');
            this.resetForm();
          }
        },
        error: (error) => {
          this.notificationService.error('Error', error, 3000);
        },
      });
  }
}
