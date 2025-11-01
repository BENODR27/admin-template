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
import { TableUtil } from '../../../shared/utils/table-util';
@Component({
  selector: 'app-team-tasks',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './team-tasks.component.html',
  styleUrl: './team-tasks.component.css',
})
export class TeamTasksComponent {
  @ViewChild('createTaskModal', { static: false }) createTaskModal!: ElementRef;
  form: FormGroup;
  filterform: FormGroup;

  tasks: any[] = [];
  topics: any[] = [];
  tasktypes: any;
  statuses: any[] = ['not-started', 'inprogress', 'completed', 'cancelled'];
  teamId: any = null;
  currentEmpCode: any;
  uniqueEmployees: any[] = [];
  filteredTasks: any[] = [];
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService
  ) {
    this.currentEmpCode = this.localStorage.getItem('currentEmpId');
    this.localStorage.setItem('lastpage', '/pms/team/tasks');

    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      topicId: ['', Validators.required],
      taskTypeId: ['', Validators.required],
      description: ['', Validators.required],
      status: ['not-started', Validators.required],
      empCode: ['', Validators.required],
    });

    this.filterform = this.formBuilder.group({
      fromDate: [''],
      toDate: [''],
      tasktype: [''],
      topic: [''],
      status: [''],
      userId: [''],
    });
    const today = new Date().toISOString().split('T')[0];

    this.filterform.patchValue({ fromDate: today, toDate: today });
    // this.fetchTasks();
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
    const savedFilters = localStorage.getItem('filterFormtt');
    if (savedFilters) {
      this.filterform.patchValue(JSON.parse(savedFilters));
    }

    // Subscribe to form changes and save them
    this.filterform.valueChanges.subscribe((values) => {
      localStorage.setItem('filterFormtt', JSON.stringify(values));
    });
    this.fetchTasks();
  }
  exportTable(): void {
    TableUtil.exportTableToExcel('downloadReport', 'TEAM TASKS');
    this.notificationService.success(
      'Good job!',
      'Report Downloaded Successfully!',
      2000
    );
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
        this.tasks = this.filteredTasks = response.result || [];
        this.uniqueEmployees = Array.from(
          new Map(
            this.tasks.map((task) => [
              task.empCode,
              {
                empCode: task?.empCode,
                employeeName: task?.employeeData?.employeeName,
              },
            ])
          ).values()
        );
        this.tasks.length == 0
          ? this.notificationService.error('No Results', 'No Tasks Found!')
          : '';
      });
  }
  filterTasks(): void {
    const { userId } = this.filterform.value;
    this.filteredTasks = userId
      ? this.tasks.filter((task) => task.empCode === userId)
      : this.tasks;
  }
  onSubmit(): void {
    console.log('Form submitted:', this.form.value);
    const formData: any = this.form.value;
    formData.teamId = this.teamId; // Add teamId to the form data
    this.apiService.addData(formData, PAC.API_URL + PAC.Tasks).subscribe({
      next: (response) => {
        if (response?.status === 200 && response?.result) {
          this.tasks.push(response.result);
          this.filteredTasks.push(response.result);
          this.notificationService.info('Success', 'Task Added Successfully');
          this.form.reset();
          const modalElement = this.createTaskModal.nativeElement;
          if (modalElement) {
            modalElement.classList.remove('show');
            modalElement.style.display = 'none';
            document.body.classList.remove('modal-open');
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
              backdrop.remove();
            }
          }
        }
      },
      error: (error) => {
        this.notificationService.error('Error', error, 3000);
      },
    });
  }
}
