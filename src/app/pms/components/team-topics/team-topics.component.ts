import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { PMS_API_CONSTANTS as PAC } from '../../constants/pms-api.constants';
import { HttpParams } from '@angular/common/http';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
@Component({
  selector: 'app-team-topics',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './team-topics.component.html',
  styleUrl: './team-topics.component.css',
})
export class TeamTopicsComponent {
  @ViewChild('createTopicModal') createTopicModal!: ElementRef;
  form: FormGroup;
  topics: any[] = [];
  statuses: string[] = ['not-started', 'in-progress', 'completed'];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTopicId: string | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      startTime: ['', Validators.required],
      estimatedEndTime: ['', Validators.required],
      description: ['', Validators.required],
      status: ['not-started'],
    });
    this.route.queryParams.subscribe((params) => {
      this.teamId = params['teamId'];
      this.fetchTopics();
    });
  }

  fetchTopics(): void {
    const queryParams = `?teamId=${this.teamId}`;

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.Topics)
      .subscribe((response) => {
        this.topics = response.result || [];
      });
  }

  onEdit(topic: any): void {
    this.isEditMode = true;
    this.editingTopicId = topic.id;

    // Convert date fields to ISO string format for datetime-local input
    const formattedStartTime = new Date(topic.startTime)
      .toISOString()
      .slice(0, 16);
    const formattedEstimatedEndTime = new Date(topic.estimatedEndTime)
      .toISOString()
      .slice(0, 16);

    this.form.patchValue({
      name: topic.name,
      startTime: formattedStartTime,
      estimatedEndTime: formattedEstimatedEndTime,
      description: topic.description,
      status: topic.status,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.teamId = this.teamId;

    if (this.isEditMode && this.editingTopicId) {
      // Update existing topic
      this.apiService
        .updateData(
          Number(this.editingTopicId),
          formData,
          PAC.API_URL + PAC.Topics
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchTopics();
              this.notificationService.info('Success', 'Updated Successfully');
              this.resetForm();
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    } else {
      // Create new topic
      formData.status = 'not-started';
      this.apiService.addData(formData, PAC.API_URL + PAC.Topics).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.fetchTopics();
            this.notificationService.info('Success', 'Reported Successfully');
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
    this.editingTopicId = null;
  }
}
