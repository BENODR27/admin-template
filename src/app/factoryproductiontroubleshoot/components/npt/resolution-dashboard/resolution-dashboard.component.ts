import { Component } from '@angular/core';
import { TableUtil } from '../../../../shared/utils/table-util';
import { ApiService } from '../../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../auth/services/auth.service';
@Component({
  selector: 'app-resolution-dashboard',
  standalone: false,
  templateUrl: './resolution-dashboard.component.html',
  styleUrl: './resolution-dashboard.component.css',
})
export class ResolutionDashboardComponent {
  nptsList: any[] = []; // To hold the response data
  dataFetched: boolean = false; // Flag to track if data has been fetched
  invoiceId: string = ''; // To hold the input Invoice ID
  departments: string[] = []; // Departments from the API constants

  productionPlan: any = {};
  facilityCodes: any = [
    'CF1',
    'CF2',
    'CF3',
    'CF6',
    'CF7',
    'CF8',
    'CF10',
    'CF11',
    'CF12',
    'CF12LOC',
    'CFAJLN',
    'CFBUS',
    'CFFAG',
    'CFJN',
    'CFJR',
    'CFJUD',
    'CFJV',
    'CFMOAB',
    'CFTAF',
    'CMC',
    'GIA1',
    'GIA2',
    'GIA3',
  ];

  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  form: FormGroup; // Reactive form instance
  // Sample data structure representing categorized data for facilities and departments
  facilityData: any = {};

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      workcenter: [''],
      // fromDate: ['', Validators.required],
      // toDate: ['', Validators.required],
      selectedFacilityCode: [''],
      selectedDepartment: ['', Validators.required],
      status: [''],
    });
    this.departments = FAC.departments; // Initialize departments from API constants
    this.resetfacilityData();
  }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ fromDate: today, toDate: today });
  }

  fetchnptsList(): void {
    if (this.form.valid) {
      const { fromDate, toDate, selectedDepartment, selectedFacilityCode } =
        this.form.value;
      let filter =
        '?status=Pending' +
        (selectedFacilityCode ? `&facility=${selectedFacilityCode}` : ``) +
        // (toDate ? `&toDate=${toDate}` : ``) +
        (selectedDepartment ? `&department=${selectedDepartment}` : ``);
      this.apiService
        .getDatasByFilter(filter, FAC.API_URL + FAC.NPT)
        .subscribe((response) => {
          if (response.result.length > 0) {
            response.result.forEach((item: any) => {
              const facility = item.facility;
              const status = item.status.toLowerCase();

              if (!this.facilityData.datas[facility]) {
                this.facilityData.datas[facility] = {
                  noOfPendingTickets: { count: 0 },
                  totalLostTime: { count: 0 },
                };
              }
              this.facilityData.noOfPendingTickets++;
              this.facilityData.datas[facility].noOfPendingTickets.count++;

              this.facilityData.datas[facility].totalLostTime.count +=
                item.totalLostMinute;

              this.facilityData.subTotal =
                this.facilityData.noOfPendingTickets -
                this.facilityData.totalLostTime;
            });
            this.notificationService.success(
              'Good job!',
              'Report Generated Successfully!'
            );
            this.nptsList = response.result;
            this.dataFetched = true;
          } else {
            this.notificationService.error('No Results', 'No Data Found!');
            this.nptsList = [];
            this.resetfacilityData();
            this.dataFetched = false;
          }
        });
    } else {
      this.notificationService.info('Info', 'Select Required Details');
    }
  }

  resetfacilityData(): void {
    this.facilityData = {
      datas: this.facilityCodes.reduce((acc: any, facilityCode: string) => {
        acc[facilityCode] = {
          noOfPendingTickets: { count: 0 },
          totalLostTime: { count: 0 },
        };
        return acc;
      }, {}),
      noOfPendingTickets: 0,
      totalLostTime: 0,
      subTotal: 0,
    };
  }
  exportTable(): void {
    if (this.nptsList.length > 0) {
      TableUtil.exportTableToExcel('sourcingAsnTable', 'SourcingAsnReport');
      this.notificationService.success('Good job!', 'Fetched Successfully!');
    } else {
      this.notificationService.error('No Results', 'No Data to Download!');
    }
  }

  onStatusChange(row: any): void {
    const updatedStatus = row.status;
    const payload = {
      id: row.id,
      status: updatedStatus,
      remark: row.remark,
    };

    this.apiService
      .updateData(row.id, payload, FAC.API_URL + FAC.NPT)
      .subscribe((response) => {
        this.notificationService.success(
          'Success',
          `Status updated to ${updatedStatus}`
        );
        this.fetchnptsList(); // Refresh the list after status update
      });
  }
  get displayedFacilityCodes(): string[] {
    const selected = this.form.get('selectedFacilityCode')?.value;
    return selected ? [selected] : this.facilityCodes;
  }
}
