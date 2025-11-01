import { Component } from '@angular/core';
import { ApiService } from '../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../constants/fpt-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-challenges-report',
  standalone: false,
  templateUrl: './report-challenge.component.html',
  styleUrls: ['./report-challenge.component.css'],
})
export class ReportChallengeComponent {
  rootCauseOptions: string[] = [];
  productionPlan: any = {};
  facilityCodes: any = [];
  dataFetched: boolean = false;

  selectedWorkcenters: string[] = []; // Workcenters for the selected facility

  onFacilityChange() {
    // Update the workcenters based on the selected facility
    if (this.form.get('selectedFacilityCode')?.value) {
      this.selectedWorkcenters =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
    }
  }

  tdata: any = {
    Cutting: [
      'Fabric defects',
      'Cut panel issues',
      'Numbering/Bundling issue',
      'Missing bundle qty',
      'Input delay',
      'No Issues Found',
      'Others',
    ],
    Mechanical: [
      'Frequent M/C Breakdown',
      'Oil leakage',
      'Mechanic unavailability',
      'Missing needle parts',
      'Spare parts Error',
      'No Issues Found',
      'Others',
    ],
    Technical: [
      'Operator training ',
      'Template/gauge error',
      'No Issues Found',
      'Others',
    ],
    People: [
      'Absenteeism',
      'Operator grievance',
      'Health/personal issues',
      'Others',
      'No Issues Found',
    ],
    Planning: [
      'Trims unvailablity',
      'Fabric unvailability',
      'Change in feeding plan',
      'No Issues Found',
      'Others',
    ],
    IE: ['Line balancing', 'Improper COT', 'No Issues Found', 'Others'],
    Others: [],
  };

  form: FormGroup; // Reactive form instance
  warehouses: any[] = [];

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private storage: LocalStorageService,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      workcenter: ['', Validators.required],
      challenge: ['', Validators.required],
      remarks: [''],
      selectedFacilityCode: ['', Validators.required],
      selectedCategory: ['', Validators.required],
      selectedRootCause: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    this.fetchProductionPlan();
    console.log('R' + this.authService.hasPermission('CFAI1'));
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
  reportAndNavigate(): void {
    const formData: any = this.form.value;
    if (this.form.valid) {
      this.apiService
        .addData(
          {
            userId: this.storage.getItem('userId'),
            facility: formData.selectedFacilityCode,
            workCenter: formData.workcenter,
            category: formData.selectedCategory,
            rootCause: formData.selectedRootCause,
            solution: null,
            problem: formData.remarks ?? null,
            type: formData.challenge,
            empId: this.storage.getItem('currentEmpId'),
            empName: this.storage.getItem('currentEmpName'),
          },
          FAC.API_URL + FAC.CHALLENGE
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Reported Successfully');
              this.form.reset();
              this.storage.setItem('navtitle', 'Reports List');
              this.router.navigate(['/fpt/challenges/report/list']);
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
  report(): void {
    const formData: any = this.form.value;
    if (this.form.valid) {
      this.apiService
        .addData(
          {
            userId: this.storage.getItem('userId'),
            facility: formData.selectedFacilityCode,
            workCenter: formData.workcenter,
            category: formData.selectedCategory,
            rootCause: formData.selectedRootCause,
            solution: null,
            problem: formData.remarks ?? null,
            type: formData.challenge,
            empId: this.storage.getItem('currentEmpId'),
            empName: this.storage.getItem('currentEmpName'),
          },
          FAC.API_URL + FAC.CHALLENGE
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Reported Successfully');
              this.form.reset();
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
  // Helper method to group by facilityCode and ensure unique workcenters
  groupByFacility(data: any[]): { [key: string]: string[] } {
    const groupedData: { [key: string]: Set<string> } = {};

    data.forEach((item) => {
      // If the facilityCode doesn't exist in the groupedData, initialize it with a Set
      if (!groupedData[item.facilityCode]) {
        if (this.authService.hasPermission(item.facilityCode)) {
          this.form.patchValue({ selectedFacilityCode: item.facilityCode });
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

  updateRootCauseOptions() {
    // Reset root cause options to empty if category is 'Others'
    if (this.form.get('selectedCategory')?.value === 'Others') {
      this.rootCauseOptions = [];
      this.form.patchValue({ selectedRootCause: '' });
    } else {
      // Update root cause options based on the selected category
      this.rootCauseOptions =
        this.tdata[this.form.get('selectedCategory')?.value] || [];
    }
  }
}
