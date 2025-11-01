import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FileUploadService } from '../../../../shared/services/file-upload/file-upload.service';
import { ApiService } from '../../../../shared/services/api/api.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
import { S_CONSTANTS } from '../../../../shared/constants/s-constants';
@Component({
  selector: 'app-view-audit-page',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './view-audit-page.component.html',
  styleUrl: './view-audit-page.component.css',
})
export class ViewAuditPageComponent {
  isCorrectiveActionEnabled = false;
  scores: any = {
    Safety: false,
    Sort: false,
    SetinOrder: false,
    Shine: false,
    Standardize: false,
    Sustain: false,
  };
  videoInput: HTMLInputElement | null = null;
  fileInput: HTMLInputElement | null = null;
  imageInput: HTMLInputElement | null = null;
  selectedImages: File[] = [];
  imagePreviews: string[] = [];

  endPoint = EXP.API_URL + EXP.AU6SAudit;
  auditId: any;
  schedule: any;
  subLocations: any;
  data: any;
  isSection1Valid = false;
  questionGroup: any;
  apiUrl = '';
  selectedImage: string | null = null;

  constructor(
    private apiService: ApiService,
    private localStorage: LocalStorageService
  ) {
    this.auditId = this.localStorage.getItem('AUAuditID');

    this.fetchData();
    this.apiUrl = S_CONSTANTS.API_URL;
  }
  ngOnInit(): void {}
  fetchData(): void {
    this.apiService
      .getDataById(this.auditId, this.endPoint)
      .subscribe((response) => {
        this.data = response?.result || [];
        this.scores = {
          Safety: this.data?.safety,
          Sort: this.data?.sort,
          SetinOrder: this.data?.setInOrder,
          Shine: this.data?.shine,
          Standardize: this.data?.standardize,
          Sustain: this.data?.sustain,
        };
      });
  }
  openImageModal(imageUrl: string) {
    this.selectedImage = imageUrl;
  }

  closeImageModal() {
    this.selectedImage = null;
  }
}
