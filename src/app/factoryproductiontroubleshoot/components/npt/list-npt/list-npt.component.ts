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
  selector: 'app-list-npt',
  standalone: false,
  templateUrl: './list-npt.component.html',
  styleUrl: './list-npt.component.css',
})
export class ListNptComponent {
  nptsList: any[] = []; // To hold the response data
  dataFetched: boolean = false; // Flag to track if data has been fetched
  invoiceId: string = ''; // To hold the input Invoice ID

  productionPlan: any = {};
  facilityCodes: any = [];

  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  form: FormGroup; // Reactive form instance

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService,
    private storage: LocalStorageService
  ) {
    this.form = this.formBuilder.group({
      workcenter: [''],
      fromDate: [''],
      toDate: [''],
      selectedFacilityCode: [''],
      status: [''],
    });
  }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ fromDate: today, toDate: today });
    this.fetchMetaData();
    // this.fetchnptsList();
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
  onFacilityChange() {
    // Update the workcenters based on the selected facility

    if (this.form.get('selectedFacilityCode')?.value) {
      let temp =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
      console.log(temp);
      this.selectedWorkcenters = Object.keys(temp);
      if (this.selectedWorkcenters.length == 1) {
        this.form.patchValue({
          workcenter: this.selectedWorkcenters[0],
        });
      }
    }
  }
  fetchnptsList(): void {
    if (this.form.valid) {
      const { fromDate, toDate, selectedFacilityCode, workcenter, status } =
        this.form.value;
      let filter =
        (fromDate ? `?fromDate=${fromDate}` : ``) +
        (toDate ? `&toDate=${toDate}` : ``) +
        (selectedFacilityCode ? `&facility=${selectedFacilityCode}` : ``) +
        (workcenter ? `&workCenter=${workcenter}` : ``) +
        (status ? `&status=${status}` : ``);
      this.apiService
        .getDatasByFilter(filter, FAC.API_URL + FAC.NPT)
        .subscribe((response) => {
          console.log(response);
          if (response.result.length > 0) {
            this.notificationService.success(
              'Good job!',
              'Report Generated Successfully!'
            );
            this.nptsList = response.result;
            this.dataFetched = true;
          } else {
            this.notificationService.error('No Results', 'No Data Found!');
            this.nptsList = [];
            this.dataFetched = false;
          }
        });
    } else {
      this.notificationService.info('Info', 'Select Required Details');
    }
  }
  exportTable(): void {
    if (this.nptsList.length > 0) {
      TableUtil.exportTableToExcel('nptssTable', 'nptdata');
      this.notificationService.success(
        'Good job!',
        'Report Downloaded Successfully!'
      );
    } else {
      this.notificationService.error('No Results', 'No Data to Download!');
    }
  }
}
