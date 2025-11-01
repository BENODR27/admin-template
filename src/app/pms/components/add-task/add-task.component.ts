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
import { Router, RouterLink } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
@Component({
  selector: 'app-add-task',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent {
  form: FormGroup;

  tasks: any[] = [];
  topics: any[] = [];
  tasktypes: any;
  statuses: any[] = ['not-started', 'inprogress', 'completed', 'cancelled'];
  teamId: any = null;
  currentEmpCode: any;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private router: Router
  ) {
    this.currentEmpCode = this.localStorage.getItem('currentEmpId');

    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      topicId: ['', Validators.required],
      taskTypeId: ['', Validators.required],
      description: ['', Validators.required],
    });
  }
  private buildQueryString(params: Record<string, any>): string {
    const queryString = Object.entries(params)
      .filter(([_, value]) => value !== null && value !== undefined)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&');

    return queryString ? `?${queryString}` : '';
  }
  ngOnInit(): void {
    this.fetchTopics();
    this.fetchTaskTypes();
  }
  fetchTopics(): void {
    const queryParams = `?teamId=${this.teamId}`;

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.Topics)
      .subscribe((response) => {
        this.topics = response.result || [];
      });
  }
  fetchTaskTypes(): void {
    const queryParams = `?teamId=${this.teamId}`;

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.TaskTypes)
      .subscribe((response) => {
        this.tasktypes = response.result || [];
      });
  }

  onSubmit(type: string): void {
    console.log('Form submitted:', this.form.value);
    const formData: any = this.form.value;
    formData.empCode = this.currentEmpCode;
    formData.teamId = this.teamId; // Add teamId to the form data
    formData.status = 'not-started'; 
    // formData.startTime = new Date().toISOString(); // Add startTime to the form data
    this.apiService.addData(formData, PAC.API_URL + PAC.Tasks).subscribe({
      next: (response) => {
        if (response?.status === 200 && response?.result) {
          this.notificationService.info('Success', 'Task Added Successfully');
          this.form.reset();
          if (type != 'more') {
            this.router.navigate(['/pms/tasks']);
          }
        }
      },
      error: (error) => {
        this.notificationService.error('Error', error, 3000);
      },
    });
  }
}
