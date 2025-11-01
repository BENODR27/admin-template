import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { CommonModule } from '@angular/common';
import { PMS_API_CONSTANTS as PAC } from '../../constants/pms-api.constants';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';

@Component({
  selector: 'app-task-type',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-type.component.html',
  styleUrl: './task-type.component.css',
})
export class TaskTypeComponent implements OnInit {
  form: FormGroup;
  taskTypes: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTaskTypeId: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.fetchTaskTypes();
  }

  fetchTaskTypes(): void {
    const queryParams = `?teamId=${this.teamId}`;

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.TaskTypes)
      .subscribe((response) => {
        this.taskTypes = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTaskTypeId = taskType.id;
    this.form.patchValue({
      name: taskType.name,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.teamId = this.teamId;

    if (this.isEditMode && this.editingTaskTypeId) {
      // Update existing task type
      this.apiService
        .updateData(
          Number(this.editingTaskTypeId),
          formData,
          PAC.API_URL + PAC.TaskTypes
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchTaskTypes();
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
      this.apiService.addData(formData, PAC.API_URL + PAC.TaskTypes).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.fetchTaskTypes();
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
    this.editingTaskTypeId = null;
  }
}
