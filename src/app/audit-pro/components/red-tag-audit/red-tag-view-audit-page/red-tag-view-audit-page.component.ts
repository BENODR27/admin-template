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
  selector: 'app-red-tag-view-audit-page',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './red-tag-view-audit-page.component.html',
  styleUrl: './red-tag-view-audit-page.component.css',
})
export class RedTagViewAuditPageComponent {
  isCorrectiveActionEnabled = false;
  scores: any = {
    cbox1: false,
    cbox2: false,
    cbox3: false,
    cbox4: false,
  };
  videoInput: HTMLInputElement | null = null;
  fileInput: HTMLInputElement | null = null;
  imageInput: HTMLInputElement | null = null;
  selectedImages: File[] = [];
  imagePreviews: string[] = [];

  endPoint = EXP.API_URL + EXP.AURedTagAudit;
  auditId: any;
  schedule: any;
  subLocations: any;
  data: any;
  isSection1Valid = false;
  redTagQuestionGroup: any;
  apiUrl = '';
  constructor(
    private apiService: ApiService,
    private localStorage: LocalStorageService
  ) {
    this.auditId = this.localStorage.getItem('AURedTagAuditID');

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
          cbox1: this.data?.netScore >= 1,
          cbox2: this.data?.netScore >= 2,
          cbox3: this.data?.netScore >= 3,
          cbox4: this.data?.netScore >= 4,
        };
      });
  }
}
