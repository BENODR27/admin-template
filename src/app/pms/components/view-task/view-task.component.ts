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
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
@Component({
  selector: 'app-view-task',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './view-task.component.html',
  styleUrl: './view-task.component.css',
})
export class ViewTaskComponent implements OnInit {
  form: FormGroup;
  task: any = null;
  showReason: boolean = true;
  taskId: any = null;
  currentEmpCode: any = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute,
    public localStorage: LocalStorageService
  ) {
    this.currentEmpCode = this.localStorage.getItem('currentEmpId');
    this.form = this.formBuilder.group({
      // endTime: [''],
      reason: ['', Validators.required],
      // attachment: [''],
      // remark: [''],
      status: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('id')); // Get task ID from route
    if (this.taskId) {
      this.apiService
        .getDataById(this.taskId, PAC.API_URL + PAC.Tasks)
        .subscribe({
          next: (response) => {
            console.log('Task data:', response);
            if (response?.status === 200 && response?.result) {
              this.task = response.result;
              //   {
              //     "id": "2",
              //     "name": "Fix Login Bug",
              //     "teamId": 1,
              //     "topicId": 1,
              //     "taskTypeId": 1,
              //     "description": "Fix the login issue",
              //     "assignedUserId": 1,
              //     "empCode": "102301",
              //     "startTime": "2025-04-26T12:15:20.511Z",
              //     "endTime": null,
              //     "reason": null,
              //     "attachment": null,
              //     "remark": null,
              //     "status": "not-started",
              //     "approval": null,
              //     "createdAt": "2025-04-26T12:15:20.511Z",
              //     "updatedAt": "2025-04-26T12:15:20.511Z"
              // }
              this.form.patchValue({
                status: this.task.status,
              });
            }
          },
          error: (error) => {
            this.notificationService.error(
              'Error',
              'Failed to load task data',
              3000
            );
          },
        });
    }
  }
  onStatusChange() {
    const status = this.form.get('status')?.value;
    console.log('Status changed:', status);
    // if (status != this.task.status) {
    //   this.showReason = true;
    // } else {
    //   this.showReason = false;
    //   this.form.patchValue({
    //     reason: null,
    //   });
    // }
    this.showReason = true;

    if (this.task.status == 'not-started' && status == 'in-progress') {
      this.form.patchValue({
        startTime: new Date().toISOString(),
      });
    }
    if (status === 'completed') {
      this.form.patchValue({
        endTime: new Date().toISOString(),
      });
    }
  }
  onSubmit(): void {
    console.log('Form submitted:', this.form.value);
    const formData: any = this.form.value;
    let createParams = {};
    let updateParams = {};
    if (
      this.task?.status == 'not-started' &&
      formData?.status == 'in-progress'
    ) {
      createParams = {
        taskId: this.task.id,
        updatedBy: this.currentEmpCode,
        reason: formData.reason,
        startTime: new Date().toISOString(),
        status: formData.status,
      };
      updateParams = {
        reason: formData.reason,
        startTime: new Date().toISOString(),
        status: formData.status,
      };
    } else {
      createParams = {
        taskId: this.task.id,
        updatedBy: this.currentEmpCode,
        reason: formData.reason,
        // attachment: null,
        status: formData.status,
      };
      updateParams = {
        reason: formData.reason,
        status: formData.status,
      };
    }
    if (formData?.status === 'completed') {
      updateParams = {
        reason: formData.reason,
        endTime: new Date().toISOString(),
        status: formData.status,
        taskResult:
          this.task?.estimatedEndTime >= new Date().toISOString()
            ? 'completed-on-time'
            : 'completed-late',
      };
    }

    this.apiService
      .addData(createParams, PAC.API_URL + PAC.TaskDetail)
      .subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.apiService
              .updateData(this.taskId, updateParams, PAC.API_URL + PAC.Tasks)
              .subscribe({
                next: (response) => {
                  if (response?.status === 200 && response?.result) {
                    this.notificationService.info(
                      'Success',
                      'Task Updated Successfully'
                    );
                    this.form.reset();
                    this.router.navigate(['/pms/tasks']);
                  }
                },
                error: (error) => {
                  this.notificationService.error('Error', error, 3000);
                },
              });
          }
        },
        error: (error) => {
          this.notificationService.error('Error', error, 3000);
        },
      });
  }
}
