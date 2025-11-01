import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { AuthService } from '../../../../auth/services/auth.service';
import { ApiService } from '../../../../shared/services/api/api.service';
@Component({
  selector: 'app-executive-crud',
  standalone: false,
  templateUrl: './executive-crud.component.html',
  styleUrl: './executive-crud.component.css',
})
export class ExecutiveCrudComponent implements OnInit {
  executivesList: any[] = [];
  ManagersList: any[] = [];
  dataFetched: boolean = false;
  executiveForm: FormGroup;
  isEditMode = false;
  isViewMode = false;
  editingId: any = null;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService
  ) {
    this.executiveForm = this.formBuilder.group({
      managerEmpCode: ['', Validators.required],
      executiveEmpCode: ['', Validators.required],
      executiveName: ['', Validators.required],
      executiveEmail: ['', [Validators.required, Validators.email]],
    });
    this.fetchExecutives();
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
  fetchExecutives(): void {
    this.apiService
      .getDatas(FAC.API_URL + FAC.NPTIEEXECUTIVE)
      .subscribe((response) => {
        if (response.result.length > 0) {
          console.log(response.result);
          this.executivesList = response.result;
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
    this.executiveForm.reset();
  }

  onEdit(row: any) {
    this.isEditMode = true;
    this.isViewMode = false;
    this.editingId = row.id;
    this.executiveForm.patchValue({
      managerEmpCode: row.managerEmpCode,
      executiveEmpCode: row.executiveEmpCode,
      executiveName: row.executiveName,
      executiveEmail: row.executiveEmail,
    });
  }

  onView(row: any) {
    this.isEditMode = true;
    this.isViewMode = true;
    this.editingId = row.id;
    this.executiveForm.patchValue({
      managerEmpCode: row.managerEmpCode,
      executiveEmpCode: row.executiveEmpCode,
      executiveName: row.executiveName,
      executiveEmail: row.executiveEmail,
    });
  }

  onDelete(row: any) {
    this.executivesList = this.executivesList.filter((e) => e.id !== row.id);
  }

  onSubmit() {
    if (this.executiveForm.invalid) return;
    const formValue = this.executiveForm.getRawValue();
    if (this.isEditMode && this.editingId) {
      this.apiService
        .updateData(this.editingId, formValue, FAC.API_URL + FAC.NPTIEEXECUTIVE)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              const idx = this.executivesList.findIndex(
                (e) => e.id === this.editingId
              );
              if (idx > -1) {
                this.executivesList[idx] = { id: this.editingId, ...formValue };
              }
              this.notificationService.info('Success', 'Updated Successfully');
              this.executiveForm.reset();
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
    } else {
      if (this.executiveForm.valid) {
        this.apiService
          .addData(formValue, FAC.API_URL + FAC.NPTIEEXECUTIVE)
          .subscribe({
            next: (response) => {
              if (response?.status === 200 && response?.result) {
                const newId =
                  Math.max(0, ...this.executivesList.map((e) => e.id)) + 1;
                this.executivesList.push({ id: newId, ...formValue });
                this.notificationService.info('Success', 'Added Successfully');
                this.executiveForm.reset();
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
