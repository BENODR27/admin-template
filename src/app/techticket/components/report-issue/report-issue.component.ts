import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { TT_API_CONSTANTS as TTAC } from '../../constants/tt-api.constants';
import {
  ESC_DEPARTMENTS,
  STATIC_DATAS as TT,
} from '../../constants/static-datas.constants';
import { Router } from '@angular/router';
import { FileUploadService } from '../../../shared/services/file-upload/file-upload.service';
@Component({
  selector: 'app-report-issue',
  standalone: false,
  templateUrl: './report-issue.component.html',
  styleUrls: ['./report-issue.component.css'],
})
export class ReportIssueComponent {
  videoInput: HTMLInputElement | null = null;
  fileInput: HTMLInputElement | null = null;
  imageInput: HTMLInputElement | null = null;

  orderStyles: any[] = [];
  selectedDepartment: number = 0;
  selectedProcess: string = '';
  selectedIssue: string = '';
  isScannerActive: boolean = false;
  scanFor: string = '';
  mediaPreviews: { type: string; src: string }[] = [];
  selectedFacility: string = '';
  workcenter: string | undefined;
  form: FormGroup;
  selectedFactory: string = '';
  factories: any;
  selectedWorkcenter: string = '';
  selectedTicketType: any;
  hardwareId: string = '';
  processes: any;
  workcenters: any;
  issues: any;
  departments: any = TT.departments;
  ticketTypes: any = TT.ticketTypes;
  brands: any = TT.brands;
  trendzReport: any = TT.trendzReport;

  styles: Set<string> = new Set();
  ocs: Set<string> = new Set();
  pos: Set<string> = new Set();
  colors: Set<string> = new Set();

  facilities: any = {};
  applications: any = [];
  powerbis: any = [];

  assignedDepartmentId: string | undefined;

  selectedImages: File[] = [];
  selectedVideo: File | null = null;
  imagePreviews: string[] = [];
  videoPreview: string | null = null;
  uploadedImageUrls: string[] = [];
  uploadedVideoUrl: string | null = null;
  selectedFiles: File[] = [];
  filePreviews: string[] = [];
  fileNames: any;
yourForm: any;
  constructor(
    private fileUploadService: FileUploadService,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private storage: LocalStorageService,
    private router: Router
  ) {
    this.form = this.formBuilder.group({
      locationName: [''],
      appName: [''],
      biName: [''],
      brand: [''],
      style: [''],
      oc: [''],
      po: [''],
      color: [''],
      trendzUserName: [''],
      trendzuseremailId: [''],
      trendzReport: [''],
      empId: [''],
      emailId: [''],
      remarks: [''],
    });
  }

  ngOnInit() {
    // this.fetchDepartments();
    this.fetchFacilities();
    // this.fetchSCApplications();
    this.fetchSCPowerbis();
  }
  get stylesArray(): string[] {
    return [...this.styles];
  }

  onScanSuccess(data: any): void {
    this.hardwareId = data ?? '';
    this.isScannerActive = false;
  }
  // Handle multiple image selection and preview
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
  onFilesSelect(event: any): void {
    const input = event.target as HTMLInputElement;
    this.fileInput = input; // Store input element reference
    const maxSize = 2 * 1024 * 1024; // 1 MB size limit
    this.selectedFiles = [];
    this.filePreviews = [];

    Array.from(event.target.files).forEach((file) => {
      const fileItem = file as File;
      if (fileItem.size <= maxSize) {
        this.selectedFiles.push(fileItem);
        const reader = new FileReader();
        reader.onload = (e) => {
          this.filePreviews.push(fileItem.name);
        };
        reader.readAsDataURL(fileItem);
      } else {
        this.notificationService.error(
          'Failed',
          `File ${fileItem.name} exceeds the 2 MB size limit.`
        );
      }
    });

    // Clear the input if any file exceeds the size limit
    if (this.selectedFiles.length !== event.target.files.length) {
      event.target.value = ''; // Clear the input
    }
  }

  // Upload multiple images and get URLs
  uploadImages(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadImages(this.selectedImages, 'tt')
        .subscribe((response) => {
          console.log('Images uploaded successfully', response);
          this.uploadedImageUrls = response.fileUrls; // Assuming backend returns an array of file URLs
          resolve();
        });
    });
  }
  uploadFiles(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadFiles(this.selectedFiles, 'tt')
        .subscribe((response) => {
          console.log('Files uploaded successfully', response);
          this.fileNames = response.fileUrls; // Assuming backend returns an array of file URLs
          resolve();
        });
    });
  }
  getEscalationWithIssueName(name: string): string | undefined {
    const issue = this.issues.find((issue: any) => issue.name == name);
    return issue ? issue.escallations : undefined;
  }

  async callReport() {
    if (this.selectedImages.length > 0) {
      await this.uploadImages();
    }
    if (this.selectedVideo) {
      await this.uploadVideo();
    }
    if (this.selectedFiles.length > 0) {
      await this.uploadFiles();
    }

    await this.report();
  }

  report(): void {
    const formData: any = this.form.value;
    const metadata: any = {};
    let esc = this.getEscalationWithIssueName(this.selectedIssue)?.[0];
    console.log(esc);

    const metadataFields: any = {
      locationName: formData.locationName || '',
      appName: formData.appName || '',
      biName: formData.biName || '',
      brand: formData.brand || '',
      style: formData.style || '',
      oc: formData.oc || '',
      po: formData.po || '',
      color: formData.color || '',
      hardwareId: formData.hardwareId || '',
      trendzUserName: formData.trendzUserName || '',
      trendzuseremailId: formData.trendzuseremailId || '',
      trendzReport: formData.trendzReport || '',
      assignedHistory: [
        {
          assignedById: this.storage.getItem('userId'),
          assignedByName: this.storage.getItem('username'),
          assignedToDepartmentName: esc || null,
        },
      ],
    };

    for (const key in metadataFields) {
      if (metadataFields[key]) {
        metadata[key] = metadataFields[key];
      }
    }

    this.apiService
      .addData(
        {
          metadata: metadata,
          facility: this.selectedFacility ?? '',
          createdBy: this.storage.getItem('userId'),
          issueDepartment: this.selectedDepartment ?? '',
          assignedDepartment: esc ?? '',
          workcenter: this.selectedWorkcenter ?? '',
          process: this.selectedProcess ?? '',
          ticketType: this.selectedTicketType ?? '',
          issue: this.selectedIssue ?? '',
          remark: formData.remarks ?? '',
          images: this.uploadedImageUrls ?? [],
          files: this.fileNames ?? [],
          video: this.uploadedVideoUrl ?? null,
        },
        TTAC.API_URL + TTAC.TTMasterData
      )
      .subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.notificationService.info('Success', 'Reported Successfully');
            this.form.reset();
            this.router.navigate(['/tt/resolve/issue']);
          }
        },
        error: (error) => {
          this.notificationService.error('Wrong Details', error, 3000);
        },
      });
  }
  fetchFacilities(): void {
    this.apiService
      .getDatas(TTAC.API_URL + TTAC.ProductionFactoryLine)
      .subscribe((response) => {
        if (response.result.length > 0) {
          const facilitiesMap = new Map<string, string[]>();

          response.result.forEach((item: any) => {
            if (!facilitiesMap.has(item.Facility)) {
              facilitiesMap.set(item.Facility, []);
            }
            facilitiesMap.get(item.Facility)?.push(item.Line);
          });

          const facilitiesObject = Object.fromEntries(facilitiesMap);
          this.facilities = facilitiesObject;

          console.log(this.facilities);
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  getFacilities(): any {
    return Object.keys(this.facilities).sort();
  }
  fetchvwOrderStyles(): void {
    const { style, brand } = this.form.value;
    let filter = `?CustomerCode=${brand}`;
    this.apiService
      .getDatasByFilter(filter, TTAC.API_URL + TTAC.vwOrderStyles)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.styles.clear();
          this.ocs.clear();
          this.pos.clear();
          this.colors.clear();
          this.orderStyles = response.result;
          response.result.forEach((order: any) => {
            this.styles.add(order.StyleNumber);
            this.ocs.add(order.SONumber);
            this.pos.add(order.OrderRef);
            this.colors.add(order.Color);
          });
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  fetchDepartments(): void {
    this.apiService
      .getDatas(TTAC.API_URL + TTAC.SCDepartment)
      .subscribe((response) => {
        if (response.result.length > 0) {
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  fetchSCApplications(): void {
    this.apiService
      .getDatas(TTAC.API_URL + TTAC.SCApplication)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.applications = response?.result;
          console.log('app');
          console.log(this.applications);
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  fetchSCPowerbis(): void {
    this.apiService
      .getDatas(TTAC.API_URL + TTAC.SCPowerbi)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.powerbis = response?.result;
          console.log('pbi');
          console.log(this.powerbis);
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  updateFacilities() {
    console.log('Selected Facility:', this.selectedFacility);
    this.workcenters = this.facilities[this.selectedFacility];
  }
  updateProcesses() {
    this.processes = this.departments.find(
      (w: any) => w?.name == this.selectedDepartment
    )?.processes;
    console.log('Selected processes:', this.processes);
  }
  updateapps() {
    this.applications = this.processes.find(
      (w: any) => w?.name == this.selectedProcess
    )?.apps;
    console.log('Selected applications:', this.applications);
    this.updatebis();
  }
  updatebis() {
    this.powerbis =
      this.processes.find((w: any) => w?.name == this.selectedProcess)?.bis ??
      [];
    console.log('Selected powerbis:', this.powerbis);
  }
  updateIssues() {
    console.log('Selected Ticket Type:', this.selectedTicketType);
    this.issues = this.ticketTypes.find(
      (t: any) => t?.name === this.selectedTicketType
    )?.issues;
  }
  previewMedia(event: any) {
    const files = event.target.files; // Get selected files
    this.mediaPreviews = []; // Clear previous previews

    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();

        reader.onload = (e: any) => {
          // Check if the file is an image or video
          const fileType = file.type.startsWith('image') ? 'image' : 'video';

          // Push the media type and the base64 string into the mediaPreviews array
          this.mediaPreviews.push({
            type: fileType,
            src: e.target.result,
          });
        };

        reader.readAsDataURL(file); // Read the file as data URL (base64)
      }
    }
  }

  toggleScanner(): void {
    console.log('Scanner toggled!');
    this.isScannerActive = !this.isScannerActive;
  }

  // Handle video selection and preview
  onVideoSelect(event: any): void {
    const input = event.target as HTMLInputElement;
    this.videoInput = input; // Store input element reference
    const maxSize = 3 * 1024 * 1024; // 50 MB size limit
    let selectedFile = event.target.files[0];

    if (selectedFile.size <= maxSize) {
      this.selectedVideo = selectedFile;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.videoPreview = e.target?.result as string;
      };
      if (this.selectedVideo) {
        reader.readAsDataURL(this.selectedVideo);
      }
    } else {
      event.target.value = '';
      this.videoPreview = null;
      this.notificationService.error(
        'Failed',
        `File ${selectedFile.name} exceeds the 3 MB size limit.`
      );
    }
  }

  // Upload video and get URL
  uploadVideo(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.selectedVideo) {
        this.fileUploadService
          .uploadVideo(this.selectedVideo, 'tt')
          .subscribe((response) => {
            console.log('Video uploaded successfully', response);
            this.uploadedVideoUrl = response.fileUrl;
            resolve();
          });
      }
    });
  }
  resetForm() {
    this.selectedFiles = [];
    this.filePreviews = [];
    this.selectedVideo = null;
    this.videoPreview = null;
    if (this.videoInput) {
      this.videoInput.value = '';
    }
    if (this.fileInput) {
      this.fileInput.value = '';
    }
    if (this.imageInput) {
      this.imageInput.value = '';
    }
    this.selectedImages = [];
    this.imagePreviews = [];
    this.selectedFacility = '';
    this.selectedWorkcenter = '';
    this.selectedDepartment = 0;
    this.selectedProcess = '';
    this.selectedTicketType = '';
    this.selectedIssue = '';
    this.issues = [];
    this.form.reset();
  }
}
