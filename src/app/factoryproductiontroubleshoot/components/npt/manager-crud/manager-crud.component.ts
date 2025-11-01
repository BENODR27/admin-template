import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { AuthService } from '../../../../auth/services/auth.service';
import { ApiService } from '../../../../shared/services/api/api.service';
@Component({
  selector: 'app-manager-crud',
  standalone: false,
  templateUrl: './manager-crud.component.html',
  styleUrl: './manager-crud.component.css',
})
export class ManagerCrudComponent implements OnInit {
  ManagersList: any[] = [];
  dataFetched: boolean = false;
  ManagerForm: FormGroup;
  isEditMode = false;
  isViewMode = false;
  editingId: any = null;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService
  ) {
    this.ManagerForm = this.formBuilder.group({
      managerEmpCode: ['', Validators.required],
      managerName: ['', Validators.required], // added managerName
      managerEmail: ['', [Validators.required, Validators.email]],
      isActive: [true, Validators.required],
    });
    this.fetchManagers();
  }

  ngOnInit(): void {}

  fetchManagers(): void {
    this.apiService
      .getDatas(FAC.API_URL + FAC.NPTIEMANAGER)
      .subscribe((response) => {
        if (response.result.length > 0) {
          console.log(response.result);
          this.ManagersList = response.result;
          this.dataFetched = true;
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
          this.dataFetched = false;
        }
      });
  }

  openAddModal() {
    this.isEditMode = false;
    this.isViewMode = false;
    this.editingId = null;
    this.ManagerForm.reset({ isActive: true });
  }

  onEdit(row: any) {
    this.isEditMode = true;
    this.isViewMode = false;
    this.editingId = row.id;
    this.ManagerForm.patchValue({
      managerEmpCode: row.managerEmpCode,
      managerName: row.managerName, // added managerName
      managerEmail: row.managerEmail,
      isActive: row.isActive,
    });
  }

  onView(row: any) {
    this.isEditMode = true;
    this.isViewMode = true;
    this.editingId = row.id;
    this.ManagerForm.patchValue({
      managerEmpCode: row.managerEmpCode,
      managerName: row.managerName, // added managerName
      managerEmail: row.managerEmail,
      isActive: row.isActive,
    });
  }

  onDelete(row: any) {
    this.ManagersList = this.ManagersList.filter((e) => e.id !== row.id);
  }

  onSubmit() {
    if (this.ManagerForm.invalid) return;
    const formValue = this.ManagerForm.getRawValue();
    if (this.isEditMode && this.editingId) {
      this.apiService
        .updateData(this.editingId, formValue, FAC.API_URL + FAC.NPTIEMANAGER)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              const idx = this.ManagersList.findIndex(
                (e) => e.id === this.editingId
              );
              if (idx > -1) {
                this.ManagersList[idx] = { id: this.editingId, ...formValue };
              }
              this.notificationService.info('Success', 'Updated Successfully');
              this.ManagerForm.reset();
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
    } else {
      if (this.ManagerForm.valid) {
        this.apiService
          .addData(formValue, FAC.API_URL + FAC.NPTIEMANAGER)
          .subscribe({
            next: (response) => {
              if (response?.status === 200 && response?.result) {
                const newId =
                  Math.max(0, ...this.ManagersList.map((e) => e.id)) + 1;
                this.ManagersList.push({ id: newId, ...formValue });
                this.notificationService.info('Success', 'Added Successfully');
                this.ManagerForm.reset();
              }
            },
            error: (error) => {
              this.notificationService.error('Wrong Details', error, 3000);
            },
          });
      } else {
        this.notificationService.info('Info', 'Enter Required Details');
      }
    }
    this.dataFetched = true;
  }
}
