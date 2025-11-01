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
import { FileUploadService } from '../../../../shared/services/file-upload/file-upload.service';
import { S_CONSTANTS } from '../../../../shared/constants/s-constants';

@Component({
  selector: 'app-question-group',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './question-group.component.html',
  styleUrl: './question-group.component.css',
})
export class QuestionGroupComponent {
  form: FormGroup;
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  uploadedImageUrls: string[] = [];
  selectedImages: File[] = [];
  imageInput: HTMLInputElement | null = null;
  imagePreviews: string[] = [];
  apiUrl = '';
  constructor(
    private fileUploadService: FileUploadService,

    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.apiUrl = S_CONSTANTS.API_URL;
  }

  ngOnInit(): void {
    this.fetchDatas();
  }
  onImagesSelect(event: any): void {
    const input = event.target as HTMLInputElement;
    this.imageInput = input; // Store input element reference
    const maxSize = 1 * 1024 * 1024; // 5 MB size limit
    this.selectedImages = [];
    this.imagePreviews = [];

    Array.from(event.target.files).forEach((file) => {
      const imageFile = file as File;
      if (imageFile.size <= maxSize) {
        this.selectedImages.push(imageFile);
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreviews.push(e.target?.result as string);
        };
        reader.readAsDataURL(imageFile);
      } else {
        this.notificationService.error(
          'Failed',
          `File ${imageFile.name} exceeds the 1 MB size limit.`
        );
      }
    });

    // Clear the input if any file exceeds the size limit
    if (this.selectedImages.length !== event.target.files.length) {
      event.target.value = ''; // Clear the input
    }
  }
  async callAPI() {
    if (this.selectedImages.length > 0) {
      await this.uploadImages();
    }
    this.onSubmit();
  }
  // Upload multiple images and get URLs
  uploadImages(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadImages(this.selectedImages, 'au/question-group')
        .subscribe((response) => {
          console.log('Images uploaded successfully', response);
          this.uploadedImageUrls = response.fileUrls; // Assuming backend returns an array of file URLs
          resolve();
        });
    });
  }
  fetchDatas(): void {
    this.apiService
      .getDatasByFilter(
        `?for=${this.localStorage.getItem('secNow')}`,
        EXP.API_URL + EXP.AUQuestionGroup
      )
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }

  onEdit(taskType: any): void {
    this.isEditMode = true;
    this.editingTeamId = taskType.id;
    this.form.patchValue({
      title: taskType?.title,
      description: taskType?.description,
    });
  }

  onSubmit(): void {
    const formData: any = this.form.value;
    formData.for = this.localStorage.getItem('secNow') ?? '';

    if (this.isEditMode && this.editingTeamId) {
      formData.images = this.uploadedImageUrls ?? formData.images;

      // Update existing
      this.apiService
        .updateData(
          Number(this.editingTeamId),
          formData,
          EXP.API_URL + EXP.AUQuestionGroup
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
      formData.images = this.uploadedImageUrls ?? [];
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AUQuestionGroup)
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
  onDelete(row: any) {
    this.apiService
      .deleteData(row?.id, EXP.API_URL + EXP.AUQuestionGroup)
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
  resetForm(): void {
    this.form.reset();
    this.isEditMode = false;
    this.editingTeamId = null;
  }
}
