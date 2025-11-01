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
import { ActivatedRoute, RouterModule } from '@angular/router';
@Component({
  selector: 'app-teams',
  imports: [CommonModule, ReactiveFormsModule,RouterModule],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css',
})
export class TeamsComponent {
  form: FormGroup;
  Teams: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  depId: number | null = null;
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
    });
    this.route.queryParams.subscribe((params) => {
      this.depId = Number(params['slug']);
    });
    this.depId = this.depId || 1;
  }

  ngOnInit(): void {
    this.fetchTeams();
  }

  fetchTeams(): void {
    const queryParams = `?departmentId=${this.depId}`;

    this.apiService
      .getDatasByFilter(queryParams, PAC.API_URL + PAC.Teams)
      .subscribe((response) => {
        this.Teams = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTeamId = taskType.id;
    this.form.patchValue({
      name: taskType.name,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.teamId = this.teamId;

    if (this.isEditMode && this.editingTeamId) {
      // Update existing task type
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          PAC.API_URL + PAC.Teams
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.fetchTeams();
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
      formData.departmentId = this.depId; // Add depId to the form data
      this.apiService.addData(formData, PAC.API_URL + PAC.Teams).subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.fetchTeams();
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
