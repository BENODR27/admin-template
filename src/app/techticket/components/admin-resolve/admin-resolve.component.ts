import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { TT_API_CONSTANTS as TTAC } from '../../constants/tt-api.constants';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  ESC_DEPARTMENTS,
  STATIC_DATAS as TT,
} from '../../constants/static-datas.constants';
import { ImageModalComponent } from '../../../shared/components/image-model/image-model.component';
import { S_CONSTANTS } from '../../../shared/constants/s-constants';
import { AuthService } from '../../../auth/services/auth.service';

interface MediaPreview {
  type: 'image' | 'video';
  src: string;
}

@Component({
  selector: 'app-admin-resolve',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-resolve.component.html',
  styleUrl: './admin-resolve.component.css',
})
export class AdminResolveComponent {
  reassignDep: string = '';
  apiUrl: string = '';
  showReassign: boolean = false;
  assignedToDepartmentId: string = '';
  data: any = {};
  metadata: any = {};
  mediaPreviews: MediaPreview[] = [];
  status: any;
  form: FormGroup;
  departments: any = TT.departments;
  ticketTypes: any = TT.ticketTypes;
  facilities: any = TT.facilities;
  escalationDeps: any = [];
  selectedTicket: any;
  selectedDepartment: any;
  issues: any;
  assignedHistory: any = [];
  currentAssignedDept: string = '';
  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private storage: LocalStorageService,
    private router: Router,
    private dialog: MatDialog,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      rootCause: [''],
      status: [''],
      reassign: [false],
      department: [''],
    });
  }
  ngOnInit() {
    this.selectedTicket = Number(this.route.snapshot.paramMap.get('id'));
    this.getTicketDetail(this.selectedTicket);
    this.apiUrl = S_CONSTANTS.API_URL;
  }
  openImageModal(imageUrl: string): void {
    this.dialog.open(ImageModalComponent, {
      data: { imageUrl },
      panelClass: 'custom-dialog-container',
    });
  }
  getTicketDetail(id: number): void {
    this.apiService
      .getDataById(id, TTAC.API_URL + TTAC.TTMasterData)
      .subscribe((response) => {
        this.data = response.result;
        console.log(this.data);

        this.currentAssignedDept =
          this.data?.metadata.assignedHistory[
            this.data?.metadata?.assignedHistory?.length - 1
          ].assignedToDepartmentName ?? '';

        this.metadata = response?.result?.metadata ?? {};
        this.assignedHistory = this.metadata?.assignedHistory ?? [];
        this.form.patchValue({ status: response?.result?.status ?? '' });

        this.escalationDeps =
          this.getEscalationWithIssueName(this.data?.issue) ?? [];
        if (this.escalationDeps.length >= this.assignedHistory.length) {
          this.showReassign = this.authService.hasPermission(
            this.currentAssignedDept
          );
        }
      });
  }

  resolveOrReassign(): void {
    console.log('dsgag');
    let reqPayload: any;
    const formData: any = this.form.value;
    if (formData.reassign) {
      this.reassignDep = this.escalationDeps[this.assignedHistory.length];
      let reassignData = {
        assignedById: this.storage.getItem('userId'),
        assignedByName: this.storage.getItem('username'),
        assignedToDepartmentName: this.reassignDep,
      };
      this.metadata.assignedHistory[this.assignedHistory.length - 1].rootCause =
        formData.rootCause ?? '';
      this.metadata.assignedHistory.push(reassignData);

      reqPayload = {
        status: formData.status ?? this.data.status,
        metadata: this.metadata,
      };
      if (this.data?.secondReassign == null) {
        reqPayload.secondReassign = this.reassignDep;
      } else {
        reqPayload.thirdReassign = this.reassignDep;
      }
    } else if (formData.rootCause || formData.status) {
      this.metadata.assignedHistory[this.assignedHistory.length - 1].rootCause =
        formData.rootCause ?? '';

      reqPayload = {
        metadata: this.metadata,
        status: formData?.status ?? this.data?.status ?? '',
      };
    }

    (formData.reassign || formData.rootCause || formData.status) &&
    reqPayload &&
    this.selectedTicket
      ? this.apiService
          .updateData(
            this.selectedTicket,
            reqPayload,
            TTAC.API_URL + TTAC.TTMasterData
          )
          .subscribe({
            next: (response) => {
              this.notificationService.info(
                'Success',
                formData.reassign
                  ? 'Reassigned Successfully'
                  : 'Updated Successfully'
              );
              this.form.reset();
              this.getTicketDetail(this.selectedTicket);

              // this.router.navigate(['/tt/resolve/issue']);
            },
            error: (error) => {
              this.notificationService.error('Wrong Details', error, 3000);
            },
          })
      : null;
  }
  getDepartmentNameById(id: number): string | undefined {
    const department = this.departments.find((dept: any) => dept.id == id);
    return department ? department.name : undefined;
  }
  getESCDepartmentNameById(id: number): string | undefined {
    const department = ESC_DEPARTMENTS.find((dept: any) => dept.id == id);
    return department ? department.name : undefined;
  }
  getEscalationWithIssueName(name: string): string | undefined {
    this.issues = this.ticketTypes.find(
      (t: any) => t.name === this.data?.ticketType
    )?.issues;
    const issue = this.issues.find((issue: any) => issue.name == name);
    return issue ? issue.escallations : undefined;
  }
  onToggleChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.checked) {
      // Add your logic here
      this.form.patchValue({ reassign: true });
            this.reassignDep = this.escalationDeps[this.assignedHistory.length];

    } else {
 this.reassignDep = '';  }
  }
  goBack(): void {
    window.history.back();
  }
}
