import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { OrganizationChartModule } from 'primeng/organizationchart';
import { TreeNode } from 'primeng/api';

import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { FileUploadService } from '../../../shared/services/file-upload/file-upload.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../constants/audit-pro-api.constants';
import { S_CONSTANTS } from '../../../shared/constants/s-constants';
@Component({
  selector: 'app-view-user-mapped',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    OrganizationChartModule,
  ],
  templateUrl: './view-user-mapped.component.html',
  styleUrl: './view-user-mapped.component.css',
})
export class ViewUserMappedComponent {
  form: FormGroup;
  users: any[] = [];
  data: TreeNode[] = [];
  selectedNodes!: TreeNode[];

  selectedImages: File[] = [];
  imagePreviews: string[] = [];
  uploadedImageUrls: string[] = [];

  departmentId: any;
  teamId: any;

  constructor(
    private fileUploadService: FileUploadService,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorage: LocalStorageService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.teamId = this.localStorage.getItem('pmsTeamId');
    this.departmentId = this.localStorage.getItem('AUDepartmentID');

    this.form = this.formBuilder.group({
      shiftId: [''],
      locationId: [''],
      subLocationId: [''],
      employeeName: ['', Validators.required],
      employeeCode: ['', Validators.required],
      profilePicture: ['', Validators.required],
      reportTo: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.fetchDatas();
  }
  onDelete(row: any) {
    this.apiService
      .deleteData(row?.id, EXP.API_URL + EXP.AUUserMapping)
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
  /** Fetch all users and build organization tree */
  fetchDatas(): void {
    this.apiService
      .getDatasByFilter(
        `?departmentId=${this.departmentId}`,
        EXP.API_URL + EXP.AUUserMapping
      )
      .subscribe((response) => {
        this.users = response?.result || [];
        this.data = this.buildOrgChartTree(this.users);
      });
  }

  /** Convert flat users array into organization tree */
  buildOrgChartTree(users: any[]): TreeNode[] {
    const nodeMap: { [key: string]: TreeNode } = {};
    const roots: TreeNode[] = [];

    users.forEach((u) => {
      nodeMap[u.id] = {
        key: u.id.toString(),
        type: 'person',
        expanded: true,
        data: {
          profilePicture: u.profilePicture
            ? `${
                S_CONSTANTS.API_URL +
                  '/api/ss/uploads/au/question-group/images/' || ''
              }${u.profilePicture}`
            : 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png',
          employeeName: u.employeeName,
          employeeCode: u.employeeCode,
          id: u.id,
        },
        children: [],
      };
    });

    users.forEach((u) => {
      if (u.reportTo && nodeMap[u.reportTo]) {
        nodeMap[u.reportTo].children!.push(nodeMap[u.id]);
      } else {
        roots.push(nodeMap[u.id]);
      }
    });

    return roots;
  }

  /** Handle image file selection */
  onImagesSelect(event: any): void {
    const input = event.target as HTMLInputElement;
    const maxSize = 1 * 1024 * 1024; // 1 MB
    this.selectedImages = [];
    this.imagePreviews = [];

    Array.from(input.files || []).forEach((file) => {
      const imageFile = file as File;
      if (imageFile.size <= maxSize) {
        this.selectedImages.push(imageFile);
        const reader = new FileReader();
        reader.onload = (e) =>
          this.imagePreviews.push(e.target?.result as string);
        reader.readAsDataURL(imageFile);
      } else {
        this.notificationService.error(
          'Failed',
          `File ${imageFile.name} exceeds the 1 MB size limit.`
        );
      }
    });
  }

  uploadImages(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadImages(this.selectedImages, 'au/question-group')
        .subscribe((response) => {
          this.uploadedImageUrls = response.fileUrls;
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
    formData.departmentId = this.departmentId;
    formData.profilePicture = this.uploadedImageUrls[0] ?? '';
    formData.isRootUser = !formData.reportTo;
    formData.createdBy = this.localStorage.getItem('currentEmpId');

    this.apiService
      .addData(formData, EXP.API_URL + EXP.AUUserMapping)
      .subscribe({
        next: (response) => {
          if (response?.status === 200 && response?.result) {
            this.notificationService.info('Success', 'Added Successfully');
            this.fetchDatas();
          }
        },
        error: (error) => {
          this.notificationService.error('Error', error, 3000);
        },
      });
  }

  /** Add new user under a node */
  onAddUser(node: TreeNode): void {
    this.form.reset();
    this.form.patchValue({ reportTo: node.key });
    (document.getElementById('openModalBtn') as HTMLButtonElement)?.click();
  }
}
