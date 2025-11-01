import { Component } from '@angular/core';
import { ApiService } from '../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../constants/fpt-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-resolve-challenge',
  standalone: false,
  templateUrl: './resolve-challenge.component.html',
  styleUrls: ['./resolve-challenge.component.css'],
})
export class ResolveChallengeComponent {
  productionPlan: any = {}; // Initialize as empty object
  facilityCodes: string[] = []; // Array to store facility codes
  dataFetched: boolean = false;
  challengesList: any = [];
  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  form: FormGroup; // Reactive form instance
  inputResolveReason: { [key: string]: number } = {};

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      workcenter: [''],
      fromDate: [''],
      toDate: [],
      selectedFacilityCode: [''],
    });
  }

  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ fromDate: today, toDate: today });
    this.fetchProductionPlan();
    // this.fetchchallengesList();
  }
  onFacilityChange() {
    // Update the workcenters based on the selected facility
    if (this.form.get('selectedFacilityCode')?.value) {
      this.selectedWorkcenters =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
    }
  }
  fetchProductionPlan(): void {
    this.apiService
      .getDatas(FAC.API_URL + FAC.PRODUCTIONPLAN)
      .subscribe((response) => {
        if (response.result.length > 0) {
          // this.notificationService.success(
          //   'Good job!',
          //   'Production Plan Generated Successfully!'
          // );
          // Get the grouped production plan data with unique workcenters under each facilityCode
          this.productionPlan = this.groupByFacility(response.result);
          console.log(this.productionPlan);
          this.facilityCodes = Object.keys(this.productionPlan);
          this.dataFetched = true;
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
          this.productionPlan = [];
          this.dataFetched = false;
        }
      });
  }
  fetchchallengesList(): void {
    if (this.form.valid) {
      const { fromDate, toDate, selectedFacilityCode, workcenter } =
        this.form.value;
      let filter =
        (fromDate ? `?fromDate=${fromDate}` : ``) +
        (toDate ? `&toDate=${toDate}` : ``) +
        (selectedFacilityCode ? `&facility=${selectedFacilityCode}` : ``) +
        (workcenter ? `&workCenter=${workcenter}` : ``) +
        '&solution=null';
      this.apiService
        .getDatasByFilter(filter, FAC.API_URL + FAC.CHALLENGE)
        .subscribe((response) => {
          console.log(response);
          if (response.result.length > 0) {
            this.notificationService.success(
              'Good job!',
              'Report Generated Successfully!'
            );
            this.challengesList = response.result;
            this.dataFetched = true;
          } else {
            // this.notificationService.error('No Results', 'No Data Found!');
            this.challengesList = [];
            this.dataFetched = false;
          }
        });
    } else {
      this.notificationService.info('Info', 'Select Required Details');
    }
  }
  resolve(id: any, solution: any): void {
    const formData: any = this.form.value;
    if (this.form.valid) {
      this.apiService
        .updateData(
          id,
          {
            solution: solution,
          },
          FAC.API_URL + FAC.CHALLENGE
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Resolved Successfully');
              this.fetchchallengesList();
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
    } else {
      console.log(formData);
      this.notificationService.info('Info', 'Enter Required Details');
    }
  }
  groupByFacility(data: any[]): { [key: string]: string[] } {
    const groupedData: { [key: string]: Set<string> } = {};

    data.forEach((item) => {
      // If the facilityCode doesn't exist in the groupedData, initialize it with a Set
      if (!groupedData[item.facilityCode]) {
        if (this.authService.hasPermission(item.facilityCode)) {
          this.form.patchValue({ selectedFacilityCode: item.facilityCode });
          this.onFacilityChange();
        }
        groupedData[item.facilityCode] = new Set();
      }
      // Add the workcenterCode to the Set (this ensures uniqueness)
      groupedData[item.facilityCode].add(item.workcenterCode);
    });

    // Convert the grouped data into an object where facilityCode is the key, and workcenters are the values
    const result: { [key: string]: string[] } = {};

    Object.keys(groupedData).forEach((facilityCode) => {
      result[facilityCode] = Array.from(groupedData[facilityCode]); // Convert Set to array for workcenters
    });

    return result;
  }
}
