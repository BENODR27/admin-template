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
  selector: 'app-library-category',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './library-category.component.html',
  styleUrl: './library-category.component.css',
})
export class LibraryCategoryComponent {
  form: FormGroup;
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.fetchDatas();
  }

  fetchDatas(): void {
    this.apiService
      .getDatasByFilter('', EXP.API_URL + EXP.AULibraryCategory)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTeamId = taskType.id;
    this.form.patchValue({
      title: taskType.title,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.order = 0;
    formData.createdBy = this.localStorage.getItem('currentEmpId');

    if (this.isEditMode && this.editingTeamId) {
      // Update existing
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          EXP.API_URL + EXP.AULibraryCategory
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
      // Create new
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AULibraryCategory)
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
    this.editingTeamId = null;
  }
}
