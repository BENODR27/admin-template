import { ApiService } from '../../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../auth/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { TableUtil } from '../../../../shared/utils/table-util';
import { AUTH_API_CONSTANTS } from '../../../../auth/constants/auth-api.constants';
import Swal from 'sweetalert2';
import { CustomApiService } from '../../../services/custom-api.service';
@Component({
  selector: 'app-line-allocator',
  standalone: false,
  templateUrl: './line-allocator.component.html',
  styleUrl: './line-allocator.component.css',
})
export class LineAllocatorComponent implements OnInit {
  lineAllocatorsList: any[] = []; // To hold the response data
  dataFetched: boolean = false; // Flag to track if data has been fetched
  invoiceId: string = ''; // To hold the input Invoice ID

  productionPlan: any = {};
  facilityCodes: any = [];

  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  form: FormGroup; // Reactive form instance
  ENDPOINT = FAC.API_URL + FAC.NPTUSER;
  users: any;
  lineAllocatorForm: FormGroup;
  isEditMode = false;
  isViewMode = false;
  editingId: any = null;

  empcode = '';
  onFacilityChange() {
    if (this.form.get('selectedFacilityCode')?.value) {
      let temp =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
      console.log(temp);
      this.selectedWorkcenters = Object.keys(temp);
    }
  }
  onFacilityChangeV2() {
    if (this.lineAllocatorForm.get('factory')?.value) {
      let temp =
        this.productionPlan[this.lineAllocatorForm.get('factory')?.value] || [];
      console.log(temp);
      this.selectedWorkcenters = Object.keys(temp);
    }
  }
  fetchAllUsers() {
    this.apiService.getDatas(this.ENDPOINT).subscribe({
      next: (response) => {
        console.log(response);
        if (response.status == 200 && response?.result.length > 0) {
          this.users = response?.result;
        } else {
          this.users = [];

          this.notificationService.info('Message', 'No Data Found');
        }
      },
      error: (error) => {
        this.notificationService.error('Message', 'Something went wrong');
      },
    });
  }
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService,
    private cusApiService: CustomApiService
  ) {
    this.form = this.formBuilder.group({
      workcenter: [''],
      selectedFacilityCode: [''],
      ieManagerId: [''],
      ieExecutiveId: [''],
    });
    this.lineAllocatorForm = this.formBuilder.group({
      factory: ['', Validators.required],
      oldPlant: ['', Validators.required],
      line: ['', Validators.required],
      oldDepartment: ['', Validators.required],
      currentLineType: ['', Validators.required],
      mp: ['', Validators.required],
      ieManagerId: ['', Validators.required],
      ieManagerName: [{ value: '', disabled: true }],
      ieExecutiveId: ['', Validators.required],
      ieExecutiveName: [
        { value: '', disabled: !this.authService.hasPermission('superadmin') },
      ],
    });
    this.fetchMetaData(); // Fetch metadata on component initialization
  }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.fetchAllUsers();
  }
  fetchMetaData(): void {
    this.apiService
      .getDatas(FAC.API_URL + FAC.NPTMETADATA)
      .subscribe((response) => {
        if (response.result.length > 0) {
          console.log(response.result);
          this.productionPlan = this.groupByFacility(response.result);
          console.log(this.productionPlan);
          this.facilityCodes = Object.keys(this.productionPlan);
          this.lineAllocatorsList = response.result;
          this.dataFetched = true;
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
          this.productionPlan = [];
          this.dataFetched = false;
        }
      });
  }

  groupByFacility(data: any[]): {
    [factory: string]: { [oldPlant: string]: { [line: string]: any } };
  } {
    const groupedData: {
      [factory: string]: { [oldPlant: string]: { [line: string]: any } };
    } = {};

    data.forEach((item) => {
      const factory = item.factory;
      const oldPlant = item.oldPlant;
      const line = item.line;
      const currentLineType = item.currentLineType;

      if (!groupedData[factory]) {
        groupedData[factory] = {};
      }
      if (!groupedData[factory][oldPlant]) {
        groupedData[factory][oldPlant] = {};
      }
      if (line) {
        groupedData[factory][oldPlant][line] = currentLineType;
      }
    });

    return groupedData;
  }
  fetchlineAllocatorsList(): void {
    if (this.form.valid) {
      const { selectedFacilityCode, workcenter, ieManagerId, ieExecutiveId } =
        this.form.value;
      // Build filter query string based on selected form values
      let filter = '';
      if (selectedFacilityCode) {
        filter += `?factory=${encodeURIComponent(selectedFacilityCode)}`;
      }
      if (ieManagerId) {
        filter += filter
          ? `&ieManagerId=${encodeURIComponent(ieManagerId)}`
          : `?ieManagerId=${encodeURIComponent(ieManagerId)}`;
      }
      if (ieExecutiveId) {
        filter += filter
          ? `&ieExecutiveId=${encodeURIComponent(ieExecutiveId)}`
          : `?ieExecutiveId=${encodeURIComponent(ieExecutiveId)}`;
      }
      if (workcenter) {
        filter += filter
          ? `&oldPlant=${encodeURIComponent(workcenter)}`
          : `?oldPlant=${encodeURIComponent(workcenter)}`;
      }

      this.apiService
        .getDatasByFilter(filter, FAC.API_URL + FAC.NPTMETADATA)
        .subscribe((response) => {
          console.log(response);
          if (response.result.length > 0) {
            this.notificationService.success(
              'Good job!',
              'Report Generated Successfully!'
            );
            this.lineAllocatorsList = response.result;
            this.dataFetched = true;
          } else {
            this.notificationService.error('No Results', 'No Data Found!');
            this.lineAllocatorsList = [];
            this.dataFetched = false;
          }
        });
    } else {
      this.notificationService.info('Info', 'Select Required Details');
    }
  }
  exportTable(): void {
    if (this.lineAllocatorsList.length > 0) {
      TableUtil.exportTableToExcel('sourcingAsnTable', 'SourcingAsnReport');
      this.notificationService.success(
        'Good job!',
        'Report Downloaded Successfully!'
      );
    } else {
      this.notificationService.error('No Results', 'No Data to Download!');
    }
  }

  onManagerIdChange() {
    const empCode = this.lineAllocatorForm.get('ieManagerId')?.value;
    const manager = this.users.find((m: any) => m.empCode === empCode);
    this.lineAllocatorForm.patchValue({
      ieManagerName: manager ? manager.empName : '',
    });
  }

  onExecutiveIdChange() {
    const empCode = this.lineAllocatorForm.get('ieExecutiveId')?.value;
    const exec = this.users.find((e: any) => e.empCode === empCode);
    this.lineAllocatorForm.patchValue({
      ieExecutiveName: exec ? exec.empName : '',
    });
  }

  openAddModal() {
    this.isEditMode = false;
    this.isViewMode = false;
    this.editingId = null;
    this.lineAllocatorForm.reset();
  }

  onEdit(row: any) {
    this.isEditMode = true;
    this.isViewMode = false;
    this.editingId = row.id;
    this.lineAllocatorForm.patchValue({
      factory: row.factory,
      oldPlant: row.oldPlant,
      line: row.line,
      oldDepartment: row.oldDepartment,
      currentLineType: row.currentLineType,
      mp: row.mp,
      ieManagerId: row.ieManagerId,
      ieManagerName: row.ieManagerName,
      ieExecutiveId: row.ieExecutiveId,
      ieExecutiveName: row.ieExecutiveName,
    });
  }

  onView(row: any) {
    this.isEditMode = true;
    this.isViewMode = true;
    this.editingId = row.id;
    this.lineAllocatorForm.patchValue({
      factory: row.factory,
      oldPlant: row.oldPlant,
      line: row.line,
      oldDepartment: row.oldDepartment,
      currentLineType: row.currentLineType,
      mp: row.mp,
      ieManagerId: row.ieManagerId,
      ieManagerName: row.ieManagerName,
      ieExecutiveId: row.ieExecutiveId,
      ieExecutiveName: row.ieExecutiveName,
    });
  }

  onDelete(row: any) {
    this.apiService
      .deleteData(row?.id, FAC.API_URL + FAC.NPTMETADATA)
      .subscribe({
        next: (response) => {
          // Remove the deleted row from the local list
          this.lineAllocatorsList = this.lineAllocatorsList.filter(
            (e) => e.id !== row.id
          );
          this.notificationService.info('Success', 'Deleted Successfully');
        },
        error: (error) => {
          this.notificationService.error('Wrong Details', error, 3000);
        },
      });
  }

  onSubmit() {
    if (this.lineAllocatorForm.invalid) return;
    const formValue = this.lineAllocatorForm.getRawValue();
    if (this.isEditMode && this.editingId) {
      this.apiService
        .updateData(this.editingId, formValue, FAC.API_URL + FAC.NPTMETADATA)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              const idx = this.lineAllocatorsList.findIndex(
                (e) => e.id === this.editingId
              );
              if (idx > -1) {
                this.lineAllocatorsList[idx] = {
                  id: this.editingId,
                  ...formValue,
                };
              }
              this.notificationService.info('Success', 'Updated Successfully');
              // this.lineAllocatorForm.reset();
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
    } else {
      if (this.lineAllocatorForm.valid) {
        this.apiService
          .addData(formValue, FAC.API_URL + FAC.NPTMETADATA)
          .subscribe({
            next: (response) => {
              if (response?.status === 200 && response?.result) {
                const newId =
                  Math.max(0, ...this.lineAllocatorsList.map((e) => e.id)) + 1;
                this.lineAllocatorsList.push({ id: newId, ...formValue });
                this.notificationService.info('Success', 'Added Successfully');
                this.lineAllocatorForm.reset();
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
