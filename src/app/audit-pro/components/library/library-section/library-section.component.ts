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
  selector: 'app-library-section',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './library-section.component.html',
  styleUrl: './library-section.component.css',
})
export class LibrarySectionComponent {
  form: FormGroup;
  datas: any[] = [];
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  categoryId: number | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      mediaType: ['', Validators.required],
      url: ['', Validators.required],
    });

    this.categoryId = this.localStorage.getItem('AUCategoryID');
  }

  ngOnInit(): void {
    this.fetchDatas();
  }

  fetchDatas(): void {
    const queryParams = `?categoryId=${this.categoryId}`;

    this.apiService
      .getDatasByFilter(queryParams, EXP.API_URL + EXP.AULibrarySection)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(data: any): void {
    this.isEditMode = true;
    this.editingTeamId = data?.id;
    this.form.patchValue({
      title: data?.title,
      description: data?.description,
      mediaType: data?.mediaType,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.categoryId = this.categoryId;
    formData.order = 0;
    formData.url = formData.url ? formData.url : '--';

    if (this.isEditMode && this.editingTeamId) {
      formData.updatedBy = this.localStorage.getItem('currentEmpId');

      // Update existing
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          EXP.API_URL + EXP.AULibrarySection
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
      formData.createdBy = this.localStorage.getItem('currentEmpId');

      formData.categoryId = this.categoryId;
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AULibrarySection)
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
  onDelete(row: any) {
    this.apiService
      .deleteData(row?.id, EXP.API_URL + EXP.AULibrarySection)
      .subscribe({
        next: (response) => {
          this.fetchDatas();
          this.notificationService.info('Success', 'Deleted Successfully');
        },
        error: (error) => {
          this.notificationService.error('Wrong Details', error, 3000);
        },
      });
  }
  resetForm(): void {
    this.form.reset();
    this.isEditMode = false;
    this.editingTeamId = null;
  }
}
