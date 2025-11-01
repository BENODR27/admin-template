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
  selector: 'app-red-tag-auditing-page',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './red-tag-auditing-page.component.html',
  styleUrl: './red-tag-auditing-page.component.css',
})
export class RedTagAuditingPageComponent {
  isCorrectiveActionEnabled: boolean = false;

  isQuestionSectionEnabled: boolean = false;
  isFindingsSectionEnabled: boolean = false;
  isScoreSectionEnabled: boolean = true;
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

  endPoint = EXP.API_URL + EXP.AURedTagAuditSchedule;
  scheduleId: any;
  schedule: any;
  subLocations: any;
  lines: any;

  datas: any;
  auditBy: any;
  form: FormGroup;
  isSection1Valid = false;
  questionGroup: any;
  apiUrl = '';
  constructor(
    private fileUploadService: FileUploadService,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private router: Router
  ) {
    this.scheduleId = this.localStorage.getItem('AURedTagScheduleID');
    this.auditBy = this.localStorage.getItem('currentEmpId');
    this.form = this.formBuilder.group({
      auditor: [this.localStorage.getItem('currentEmpId')],
      startTime: [new Date().toISOString().split('T'), Validators.required],
      shiftId: ['', Validators.required],
      locationId: ['', Validators.required],
      subLocationId: [''],
      lineId: [''],
    });
    this.fetchData();
    this.apiUrl = S_CONSTANTS.API_URL;
  }
  ngOnInit(): void {}
  fetchData(): void {
    this.apiService
      .getDataById(this.scheduleId, this.endPoint)
      .subscribe((response) => {
        this.datas = response?.result || [];
        this.datas?.department?.isLineWiseAudit ? this.fetchLines() : '';
      });
  }
  fetchLines(): void {
    this.apiService
      .getDatas(
        EXP.API_URL + EXP.AULine + `?facilityId=${this.datas?.facility?.id}`
      )
      .subscribe((response) => {
        this.lines = response?.result || [];
      });
  }
  checkLine(): void {
    const { lineId } = this.form.value;
    this.apiService
      .getDatasByFilter(
        `?lineId=${lineId}&scheduleId=${this.scheduleId}`,
        EXP.API_URL + EXP.AURedTagAudit
      )
      .subscribe((response) => {
        if (response?.result?.length != 0) {
          this.form.patchValue({
            lineId: '',
          });
          this.notificationService.info(
            'Alert',
            'Already Audited this Line Please select another line '
          );
        }
      });
  }
  fetchQuestionGroup(): void {
    console.table(this.datas?.department?.locations);
    let temp =
      this.datas?.department?.locations.find(
        (loc: any) => loc.id == this.form.value?.locationId
      ) ?? '';
    console.log(temp);
    this.subLocations = temp?.subLocations;
    temp?.redTagQuestionGroupId
      ? this.apiService
          .getDataById(
            temp?.redTagQuestionGroupId,
            EXP.API_URL + EXP.AUQuestionGroup
          )
          .subscribe((response) => {
            if (response?.status === 200 && response?.result) {
              this.questionGroup = response?.result || {};
            }
          })
      : this.notificationService.info(
          'Message',
          'Observation / Explanations not assigned to this location'
        );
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
  onSubmit(page: string): void {
    const formData: any = this.form.value;
    formData.scheduleId = this.scheduleId;

    if (
      (this.datas?.department?.isLineWiseAudit &&
        formData.lineId &&
        this.form.valid) ||
      (!this.datas?.department?.isLineWiseAudit && this.form.valid)
    ) {
      formData.netScore =
        (this.scores?.cbox1 ? 1 : 0) +
        (this.scores?.cbox2 ? 1 : 0) +
        (this.scores?.cbox3 ? 1 : 0) +
        (this.scores?.cbox4 ? 1 : 0);
      formData.status =
        formData.netScore < 4 ? 'Upload Findings Pending' : 'completed';
      this.apiService
        .addData(formData, EXP.API_URL + EXP.AURedTagAudit)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Added Successfully');

              this.localStorage.setItem(
                'AURedTagAuditID',
                response?.result?.id
              );

              switch (page) {
                case 'back':
                  this.router.navigate(['/audit-pro/red-tag/audit']);
                  break;
                case 'new':
                  window.location.reload();
                  this.router.navigate(['/audit-pro/red-tag/auditing-page']);
                  break;
                case 'findings':
                  this.router.navigate(['/audit-pro/red-tag/update-findings']);
                  break;
                default:
                  break;
              }
            }
          },
          error: (error) => {
            this.notificationService.error('Error', error, 3000);
          },
        });
    } else {
      this.notificationService.error(
        'Message',
        'Please Fill Required Fields',
        3000
      );
    }
  }
}
