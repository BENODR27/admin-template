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
  selector: 'app-facilitywise-location',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './facilitywise-location.component.html',
  styleUrl: './facilitywise-location.component.css',
})
export class FacilitywiseLocationComponent {
  sec = '';
  form: FormGroup;
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  departmentId: number | null = null;
  quetionGroups: any;
  questions: any;

  groupData: any;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      questionGroupId: [''],
    });

    this.departmentId = this.localStorage.getItem('AUDepartmentID') ?? null;
  }

  ngOnInit(): void {
    this.fetchDatas();
    this.fetchQuestionGroups();
    // this.datas = [
    //   { id: 1, name: 'LOC1', status: true },
    //   { id: 2, name: 'LOC2', status: true },
    // ];
  }
  fetchQuestionGroups(): void {
    this.apiService
      .getDatasByFilter('', EXP.API_URL + EXP.AUQuestionGroup)
      .subscribe((response) => {
        this.quetionGroups = response.result || [];
      });
  }
  fetchDatas(): void {
    const queryParams = `?departmentId=${this.departmentId}`;

    this.apiService
      .getDatasByFilter(queryParams, EXP.API_URL + EXP.AULocation)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  fetchQuestions(questionGroupId: any): void {
    this.apiService
      .getDatasByFilter(
        `?questionGroupId=${questionGroupId}`,
        EXP.API_URL + EXP.AUQuestion
      )
      .subscribe((response) => {
        this.questions = response.result || [];
      });
    // this.groupData =
    //   this.quetionGroups.find(
    //     (loc: any) => loc.id === this.form.value?.questionGroupId
    //   ) ?? '';
  }
  onEdit(data: any, sec: string): void {
    this.sec = sec;
    this.isEditMode = true;
    this.editingTeamId = data.id;
    this.form.patchValue({
      name: data.name,
      questionGroupId:
        sec == '6s' ? data?.questionGroupId : data?.redTagQuestionGroupId,
    });
    let questionGroupId = '';
    switch (sec) {
      case '6s':
        questionGroupId = this.form.value?.questionGroupId;
        break;
      case 'redtag':
        questionGroupId = this.form.value?.questionGroupId;
        break;
      case 'edit':
        questionGroupId = this.form.value?.questionGroupId;
        break;
    }
    questionGroupId
      ? this.fetchQuestions(questionGroupId)
      : (this.questions = []);
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    let payload =
      this.sec == 'redtag'
        ? {
            departmentId: this.departmentId,
            name: formData.name,
            redTagQuestionGroupId: formData.questionGroupId,
          }
        : {
            departmentId: this.departmentId,
            name: formData.name,
            questionGroupId: formData.questionGroupId,
          };
    if (this.isEditMode && this.editingTeamId) {
      // Update existing task type
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          payload,
          EXP.API_URL + EXP.AULocation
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
      let payload =
        this.sec == 'redtag'
          ? {
              departmentId: this.departmentId,
              name: formData.name,
              redTagQuestionGroupId: formData.questionGroupId,
            }
          : {
              departmentId: this.departmentId,
              name: formData.name,
              questionGroupId: formData.questionGroupId,
            };
      this.apiService.addData(payload, EXP.API_URL + EXP.AULocation).subscribe({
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
