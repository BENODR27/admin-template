import { Component } from '@angular/core';
import { TableUtil } from '../../../../shared/utils/table-util';
import { ApiService } from '../../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../auth/services/auth.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { getCusQuery } from '../../../utils/npt-auth-util';

@Component({
  selector: 'app-ticket-status-dashboard',
  standalone: false,
  templateUrl: './ticket-status-dashboard.component.html',
  styleUrl: './ticket-status-dashboard.component.css',
})
export class TicketStatusDashboardComponent {
  nptsList: any[] = []; // To hold the response data
  dataFetched: boolean = false; // Flag to track if data has been fetched
  invoiceId: string = ''; // To hold the input Invoice ID
  departments: string[] = []; // Departments from the API constants

  productionPlan: any = {};
  facilityCodes: any = [];

  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  form: FormGroup; // Reactive form instance
  // Sample data structure representing categorized data for facilities and departments
  facilityData: any = {};
  onFacilityChange() {
    this.resetfacilityData();
    // Update the workcenters based on the selected facility
    if (this.form.get('selectedFacilityCode')?.value) {
      this.selectedWorkcenters =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
    }
  }

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService,
    private storage: LocalStorageService
  ) {
    this.form = this.formBuilder.group({
      workcenter: [''],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      selectedFacilityCode: ['', Validators.required],
      status: [''],
    });
    this.departments = FAC.departments; // Initialize departments from API constants
    this.resetfacilityData();
  }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ fromDate: today, toDate: today });
    this.fetchMetaData();
  }
  fetchMetaData(): void {
    const CUSQUERY = getCusQuery(this.authService, this.storage);
    this.apiService
      .getDatas(FAC.API_URL + FAC.NPTMETADATA + CUSQUERY)
      .subscribe((response) => {
        if (response.result.length > 0) {
          console.log(response.result);
          this.productionPlan = this.groupByFacility(response.result);
          console.log(this.productionPlan);
          this.facilityCodes = Object.keys(this.productionPlan);
          if (this.facilityCodes.length == 1) {
            this.form.patchValue({
              selectedFacilityCode: this.facilityCodes[0],
            });
            this.onFacilityChange();
          }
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
  fetchnptsList(): void {
    if (this.form.valid) {
      const { fromDate, toDate, selectedFacilityCode, workcenter, status } =
        this.form.value;
      let filter =
        (fromDate ? `?fromDate=${fromDate}` : ``) +
        (toDate ? `&toDate=${toDate}` : ``) +
        (selectedFacilityCode ? `&facility=${selectedFacilityCode}` : ``);
      this.apiService
        .getDatasByFilter(filter, FAC.API_URL + FAC.NPT)
        .subscribe((response) => {
          if (response.result.length > 0) {
            response.result.forEach((item: any) => {
              const department = item.department;
              const severity = item.severity.toLowerCase();
              const status = item.status.toLowerCase();

              if (!this.facilityData.datas[department]) {
                this.facilityData.datas[department] = {
                  totalRaised: { low: 0, medium: 0, high: 0 },
                  totalResolved: { low: 0, medium: 0, high: 0 },
                };
              }

              if (status === 'resolved') {
                this.facilityData.datas[department].totalResolved[severity]++;
                this.facilityData.totalResolved++;
              }
              this.facilityData.datas[department].totalRaised[severity]++;

              this.facilityData.totalRaised++;

              this.facilityData.subTotal =
                this.facilityData.totalRaised - this.facilityData.totalResolved;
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
      datas: this.departments.reduce((acc: any, department: string) => {
        acc[department] = {
          totalRaised: { low: 0, medium: 0, high: 0 },
          totalResolved: { low: 0, medium: 0, high: 0 },
        };
        return acc;
      }, {}),
      totalRaised: 0,
      totalResolved: 0,
      subTotal: 0,
    };
  }
  exportTable(): void {
    if (this.nptsList.length > 0) {
      TableUtil.exportTableToExcel('sourcingAsnTable', 'SourcingAsnReport');
      this.notificationService.success(
        'Good job!',
        'Report Downloaded Successfully!'
      );
    } else {
      this.notificationService.error('No Results', 'No Data to Download!');
    }
  }
}
