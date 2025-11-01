import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../../shared/services/api/api.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
import { FileUploadService } from '../../../../shared/services/file-upload/file-upload.service';
import { S_CONSTANTS } from '../../../../shared/constants/s-constants';
import { ViewAuditPageComponent } from '../view-audit-page/view-audit-page.component';
@Component({
  selector: 'app-update-corrective-actions-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ViewAuditPageComponent,
  ],
  templateUrl: './update-corrective-actions-page.component.html',
  styleUrl: './update-corrective-actions-page.component.css',
})
export class UpdateCorrectiveActionsPageComponent {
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
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.formBuilder.group({
      message: ['', Validators.required],
    });
    this.apiUrl = S_CONSTANTS.API_URL;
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
  uploadImages(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadImages(this.selectedImages, 'au/6scactions')
        .subscribe((response) => {
          console.log('Images uploaded successfully', response);
          this.uploadedImageUrls = response.fileUrls; // Assuming backend returns an array of file URLs
          resolve();
        });
    });
  }
  async callAPI() {
    if (this.selectedImages.length > 0) {
      await this.uploadImages();
    }
    this.onSubmit();
  }
  onSubmit(): void {
    const formData: any = this.form.value;

    formData.images = this.uploadedImageUrls ?? [];
    formData.findingBy = this.localStorage.getItem('currentEmpId');
    formData.correctedBy = this.localStorage.getItem('AUAuditID');
    formData.auditId = this.localStorage.getItem('AUAuditID');

    this.apiService
      .addData(formData, EXP.API_URL + EXP.AU6SAuditCorrectiveAction)
      .subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.router.navigate(['/audit-pro/6s/audit']);

            this.notificationService.info(
              'Success',
              'Corrective Action Added Successfully'
            );
          }
        },
        error: (error) => {
          this.notificationService.error('Error', error, 3000);
        },
      });
  }
}
