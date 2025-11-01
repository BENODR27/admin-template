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
import { RouterLink } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import Swal from 'sweetalert2';
import { TableUtil } from '../../../shared/utils/table-util';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  form: FormGroup;
  filterform: FormGroup;

  tasks: any[] = [];
  topics: any[] = [];
  tasktypes: any;
  statuses: any[] = ['not-started', 'inprogress', 'completed', 'cancelled'];
  teamId: any = null;
  currentEmpCode: any;
  isEditMode: boolean = false;
  editingTaskId: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService
  ) {
    this.currentEmpCode = this.localStorage.getItem('currentEmpId');
    this.localStorage.setItem('lastpage', '/pms/tasks');

    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      topicId: ['', Validators.required],
      taskTypeId: ['', Validators.required],
      description: ['', Validators.required],
      status: ['not-started', Validators.required],
    });

    this.filterform = this.formBuilder.group({
      fromDate: [''],
      toDate: [''],
      tasktype: [''],
      topic: [''],
      status: [''],
    });
    const today = new Date().toISOString().split('T')[0];

    this.filterform.patchValue({ fromDate: today, toDate: today });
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
    const savedFilters = localStorage.getItem('filterForm');
    if (savedFilters) {
      this.filterform.patchValue(JSON.parse(savedFilters));
    }

    // Subscribe to form changes and save them
    this.filterform.valueChanges.subscribe((values) => {
      localStorage.setItem('filterForm', JSON.stringify(values));
    });
    this.fetchTasks();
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
  fetchTasks(): void {
    const { fromDate, toDate, tasktype, topic, status } = this.filterform.value;
    const filterParams = {
      teamId: this.teamId,
      empCode: this.currentEmpCode,
      fromDate: fromDate || null,
      toDate: toDate || null,
      taskTypeId: tasktype || null,
      topicId: topic || null,
      status: status || null,
    };
    const queryParams = this.buildQueryString(filterParams);

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.Tasks)
      .subscribe((response) => {
        this.tasks = response.result || [];
        this.tasks.length == 0
          ? this.notificationService.error('No Results', 'No Tasks Found!')
          : '';
      });
  }

  onEdit(task: any): void {
    this.isEditMode = true;
    this.editingTaskId = task.id;

    this.form.patchValue({
      name: task.name,
      description: task.description,
      topicId: task.topicId,
      taskTypeId: task.taskTypeId,
      status: task.status,
    });
  }

  resetForm(): void {
    this.form.reset();
    this.isEditMode = false;
    this.editingTaskId = null;
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.empCode = this.currentEmpCode;
    formData.teamId = this.teamId;

    if (this.isEditMode && this.editingTaskId) {
      // Update existing task
      this.apiService
        .updateData(
          Number(this.editingTaskId),
          formData,
          PAC.API_URL + PAC.Tasks
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchTasks();
              this.notificationService.info('Success', 'Updated Successfully');
              this.resetForm();
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    } else {
      // Create new task
      this.apiService.addData(formData, PAC.API_URL + PAC.Tasks).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.notificationService.info('Success', 'Task Added Successfully');
            this.form.reset();
            this.tasks.push(response?.result);
          }
        },
        error: (error) => {
          this.notificationService.error('Error', error, 3000);
        },
      });
    }
  }

  onDelete(taskId: number) {
    this.notificationService
      .confirm('Do you want to delete this task?')
      .then((result) => {
        if (result.isConfirmed) {
          this.apiService
            .deleteData(taskId, PAC.API_URL + PAC.Tasks)
            .subscribe({
              next: (response?) => {
                this.notificationService.info(
                  'Success',
                  'Task Deleted Successfully'
                );
                this.fetchTasks();
              },
              error: (error) => {
                this.notificationService.error('Error', error, 3000);
              },
            });
        }
      });
  }
  exportTable(): void {
    if (this.tasks.length > 0) {
      TableUtil.exportTableToExcel('tasks', 'tasks');
      this.notificationService.success(
        'Good job!',
        'Report Downloaded Successfully!'
      );
    } else {
      this.notificationService.error('No Results', 'No Data to Download!');
    }
  }
}
