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
  selector: 'app-question',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './question.component.html',
  styleUrl: './question.component.css',
})
export class QuestionComponent {
  form: FormGroup;
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  questionGroupId: number | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      content: ['', Validators.required],
    });
    this.questionGroupId = this.localStorage.getItem('AUQuestionGroupID');
  }

  ngOnInit(): void {
    this.fetchDatas();
    // this.datas = [
    //   {
    //     id: 1,
    //     content:
    //       'The Supermarket Rack should have line wise visuals and storage location',
    //     status: true,
    //   },
    //   {
    //     id: 2,
    //     content:
    //       'The Supermarket Rack should have line wise visuals and storage location',
    //     status: true,
    //   },
    // ];
  }

  fetchDatas(): void {
    const queryParams = `?questionGroupId=${this.questionGroupId}`;

    this.apiService
      .getDatasByFilter(queryParams, EXP.API_URL + EXP.AUQuestion)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTeamId = taskType.id;
    this.form.patchValue({
      content: taskType.content,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.questionGroupId = this.questionGroupId;

    if (this.isEditMode && this.editingTeamId) {
      // Update existing
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          EXP.API_URL + EXP.AUQuestion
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
      formData.questionGroupId = this.questionGroupId;
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AUQuestion)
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
  onDelete(row: any) {
    this.apiService
      .deleteData(row?.id, EXP.API_URL + EXP.AUQuestion)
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
}
