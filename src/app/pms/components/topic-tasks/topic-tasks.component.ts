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
import { RouterLink, ActivatedRoute } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
@Component({
  selector: 'app-topic-tasks',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './topic-tasks.component.html',
  styleUrl: './topic-tasks.component.css',
})
export class TopicTasksComponent {
  @ViewChild('createTaskModal', { static: false }) createTaskModal!: ElementRef;
  form: FormGroup;
  filterform: FormGroup;

  tasks: any[] = [];
  topics: any[] = [];
  tasktypes: any;
  statuses: any[] = ['not-started', 'inprogress', 'completed', 'cancelled'];
  teamId: any = null;
  currentEmpCode: any;
  teams: any[] = [];
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.currentEmpCode = this.localStorage.getItem('currentEmpId');

    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      status: ['not-started', Validators.required],
    });

    this.filterform = this.formBuilder.group({
      fromDate: [''],
      toDate: [''],
      status: [''],
      teamId: [''],
      topicId: [''],
    });
    // const today = new Date().toISOString().split('T')[0];

    // this.filterform.patchValue({ fromDate: today, toDate: today });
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
    this.fetchTeams();
    // Read topicId from query params and patch filterform, then fetch tasks
    this.route.queryParams.subscribe((params) => {
      const topicId = params['topicId'];
      if (topicId) {
        this.filterform.patchValue({ topicId: topicId });
      }
      this.fetchTasks();
    });
  }
  fetchTopics(): void {
    this.apiService.getDatas(PAC.API_URL + PAC.Topics).subscribe((response) => {
      this.topics = response.result || [];
    });
  }
  fetchTaskTypes(): void {
    this.apiService
      .getDatas(PAC.API_URL + PAC.TaskTypes)
      .subscribe((response) => {
        this.tasktypes = response.result || [];
      });
  }
  fetchTasks(): void {
    const { fromDate, toDate, tasktype, topicId, status, teamId } =
      this.filterform.value;
    const filterParams = {
      teamId: teamId || null,
      fromDate: fromDate || null,
      toDate: toDate || null,
      topicId: topicId || null,
      status: status || null,
    };
    const queryParams = this.buildQueryString(filterParams);
    console.log('Query Params:', queryParams);
    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.Tasks)
      .subscribe((response) => {
        this.tasks = response.result || [];
      });
  }
  fetchTeams(): void {
    this.apiService.getDatas(PAC.API_URL + PAC.Teams).subscribe((response) => {
      if (response.result.length > 0) {
        this.teams = response?.result ?? [];
      }
    });
  }
  onSubmit(): void {
    console.log('Form submitted:', this.form.value);
    const formData: any = this.form.value;
    formData.empCode = this.currentEmpCode;
    formData.teamId = this.teamId; // Add teamId to the form data
    this.apiService.addData(formData, PAC.API_URL + PAC.Tasks).subscribe({
      next: (response) => {
        if (response?.status === 200 && response?.result) {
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
