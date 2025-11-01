import { Component } from '@angular/core';
import { ApiService } from '../../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AuthService } from '../../../../auth/services/auth.service';
import { getCusQuery } from '../../../utils/npt-auth-util';

@Component({
  selector: 'app-add-npt',
  standalone: false,
  templateUrl: './add-npt.component.html',
  styleUrl: './add-npt.component.css',
})
export class AddNptComponent {
  rootCauseOptions: string[] = [];
  productionPlan: any = {};
  facilityCodes: any = [];
  dataFetched: boolean = false;
  categories: string[] = [
    'BUTTON_JACKET',
    'HALF_ZIPPER_JACKET',
    'FULL_ZIP_JACKET',
    'HOODY_JACKET',
    'FULL_ZIP_HOODY_JACKET',
    'FULL_ZIP_HOODY_JACK_WOVEN',
    'HALF_ZIP_HOODY_JACKET',
    'SPORTS_BRA',
    'CAMI_VEST',
    'CREWNECK_TSHIRT',
    'BODYSUIT',
    'TANKTOP',
    'TANKTOP_BRA',
    'VNECK_TSHIRT',
    'MOCKNECK_TSHIRT',
    'KNIT_DRESS',
    'SKIRT',
    'SWEATERS_SWEATSHIRT',
    'POLO_TSHIRT',
    'SHIRTS',
    'PANTS',
    'JOGGERS',
    'CAPRI_PANTS',
    'COMPRESSION_PANTS',
    'CAPRI_LEGGING',
    'RUNNING_SHORTS',
    'BERMUDA_SHORTS',
    'BOX_SHORTS',
    'SWIM_SHORTS',
    'WOVEN_PANT',
    'WOVEN_SHORT',
    'WOVEN_CARGO_SHORT',
    'DENIM',
    'SHORTS_DENIM',
    'MEDICAL_MASK',
    'RSL 2 IN 1 SHORT',
  ];
  customers: string[] = [
    'EA',
    'DAV',
    'SAGGIANVENTURES',
    'Fabletics',
    'ATHLUX',
    'PPLN',
    'KY',
    'UA',
    'OJG',
    'JCP',
    'URBAN_OUTFITTERS',
    'ANF_Hong_Kong',
    'GBG',
    'MAG',
    'ELEGANT_APPAREL',
    'BombasLLC',
    'Carhartt',
    'Faherty',
    'Runway_Fabric_Inc',
    'NLN',
    'TGT',
    'MATTY_M',
    'ALN',
    'DASH',
    'AED',
    'Gerry',
    'Thajudeenready',
    'Coppel',
    'GAP',
    'StocklotProducts',
    'Ehsan',
    'GlobalThreads',
    'ACS',
    'WM',
    'Mahco_Inc',
    'Bass_Pro_Shops',
    'ZAECY',
    'S_Group',
    'ADS',
    'SMC',
    'MASERA',
    'Marina',
    'HBI',
    'AEO',
    'Mondetta',
    'Betterwork',
    'Gear_For_Sports',
    'Nautica',
    'BMG',
    'VAPOR_Apparel',
    'Greg_Norman',
    'Lucky_OpCo_LLC',
    'ANF',
  ];
  departments: string[] = [
    'Mechanical',
    'Production',
    'Technical',
    'Quality',
    'Cutting',
    'Store - Fabric',
    'Store - Trims',
    'Embellishment',
    'Washing',
    'Planning',
    'HR',
    'IE',
    'Packing',
    'Management',
    'CBD',
    'Natural Disaster',
    'IT',
    'Sampling',
    'Sourcing',
  ]; // Departments from the API constants
  selectedWorkcenters: string[] = []; // Workcenters for the selected facility
  styles: Set<string> = new Set(); // Set to hold unique styles
  selectedlines: string[] = [];
  selectedLineType: string = ''; // To hold the selected line type
  nptTypes: string[] = [
    'Machine',
    'Man',
    'Material',
    'Method',
    'Management',
    'Natural Disaster',
  ];

  nptReasons: { [key: string]: string[] } = {
    Mechanical: [
      'Oil Leakage',
      'Machine Breakdown',
      'Needle Brakeage',
      'Skip St.',
      'Broken St.',
      'Broken Needle Missing',
      'Machine Unavailability',
      'Feeding Delay',
    ],
    Production: [
      'Wrong Thread Used',
      'Poor Performance',
      'Style Changeover Delay',
      'Damage Issues',
      'Production Monitoring Issues',
      'Feeding Delay',
      'Re-checking',
    ],
    Technical: [
      'Wrong Pattern',
      'Wrong Standard Used',
      'Wrong Method wrong Measurement Board',
      'Wrong Shrinkage Consideration',
      'Wrong Measurement Sheet',
      'Wrong Sample',
      'Wrong Thread Used',
      'Style Changeover Delay',
      'Feeding Delay',
    ],
    Quality: [
      'Wrong Standard Used',
      'Wrong Thread Used',
      'Waiting For Quality Approval',
      'Check Stock',
      'Feeding Delay',
      'Quality Issues',
      'Re-checking',
    ],
    Cutting: [
      'Wrong Shrinkage Consideration',
      'Input Delay',
      'No Input',
      'Cut Panel Quality Issues',
      'Shade Issues',
    ],
    'Store - Fabric': ['Fabric Delay', 'Shade Issues', 'Fabric Quality Issues'],
    'Store - Trims': [
      'Trims Delay',
      'Trim Quality Issues',
      'Packing Trims Delay',
    ],
    Embellishment: [
      'Embroidery Delay',
      'Printing Delay',
      'Print Panel Quality issue',
      'Laser Panel delay',
    ],
    Washing: ['Washing Delays', 'Washing Quality Issues'],
    Planning: ['Unplanned Changeovers', 'Style Changeover Delay'],
    HR: [
      'Absents',
      'Later Coming',
      'Sick-Clinic',
      'HR Process',
      'Manpower Issues',
      'Early Departure',
      'Welfare Issues',
    ],
    IE: [
      'Wrong Ob',
      'Wrong Layout',
      'Style Changeover Delay',
      'IE Capacity Issues',
      'Feeding Delay',
    ],
    Packing: ['Iron Stock'],
    Management: [
      'Waiting For Quality Approval',
      'Waiting For Management Approval',
      'Meetings',
      'Trainings',
      'Info. Flow',
      'Early Leaving During Festival',
      'No Work',
      'Transportation Delay',
      'Manpower Issues',
    ],
    CBD: ['Steam Problem', 'Electricity Problem', 'Air Compressor Problem'],
    'Natural Disaster': [
      'Rainfall',
      'Snow Fall',
      'Sand Strom',
      'Heat wave(no AC)',
      'Earthquake',
    ],
    IT: ['Tag Scan issue'],
    Sampling: ['Wrong Pattern', 'Wrong Sample', 'Sample Delay'],
    Sourcing: [
      'Fabric Delay',
      'Fabric Shortage',
      'Trims Shortage',
      'Thread Shortage',
    ],
  };

  filteredNptReasons: string[] = []; // Filtered reasons based on selected department

  onFacilityChange() {
    // Update the workcenters based on the selected facility

    if (this.form.get('selectedFacilityCode')?.value) {
      let temp =
        this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
      console.log(temp);
      this.selectedWorkcenters = Object.keys(temp);
      if (this.selectedWorkcenters.length == 1) {
        this.form.patchValue({
          plant: this.selectedWorkcenters[0],
        });
        this.onPlantChange();
      }
    }
  }
  onPlantChange() {
    // Update the workcenters based on the selected facility
    let plant = this.form.get('plant')?.value;
    let temp =
      this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
    this.selectedlines = Object.keys(temp[plant]);
    console.log(this.selectedlines);
  }
  onLineChange() {
    // Update the workcenters based on the selected facility
    let plant = this.form.get('plant')?.value;
    let line = this.form.get('line')?.value;

    let temp =
      this.productionPlan[this.form.get('selectedFacilityCode')?.value] || [];
    this.selectedLineType = temp[plant][line];
  }
  form: FormGroup; // Reactive form instance

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private storage: LocalStorageService,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      selectedFacilityCode: ['', Validators.required],
      plant: ['', Validators.required],
      department: ['', Validators.required],
      style: ['', Validators.required],
      severity: ['', Validators.required],
      nptType: [''],
      nptReason: ['', Validators.required],
      workstationImpact: ['', Validators.required],
      minsLostPerWorkstation: ['', Validators.required],
      line: ['', Validators.required],
      productCategory: ['', Validators.required],
      customer: ['test', Validators.required],
      comment: [''],
    });
    this.departments = FAC.departments; // Initialize departments from API constants
  }
  ngOnInit(): void {
    this.fetchProductionPlan();
    this.fetchMetaData();
    // Optionally, subscribe to department changes to update reasons automatically
    this.form
      .get('department')
      ?.valueChanges.subscribe(() => this.onDepartmentChange());
  }
  onWorkcenterChange() {
    this.form.patchValue({
      severity: this.calculateSeverity(
        'Big',
        this.form.get('workstationImpact')?.value
      ),
    });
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
  fetchProductionPlan(): void {
    this.apiService
      .getDatas(FAC.API_URL + FAC.PRODUCTIONPLAN)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.groupStyles(response.result);
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
          this.productionPlan = [];
          this.dataFetched = false;
        }
      });
  }
  reportAndNavigate(): void {
    const formData: any = this.form.value;

    if (
      this.form.valid &&
      this.categories.includes(formData?.productCategory)
    ) {
      this.apiService
        .addData(
          {
            userId: this.storage.getItem('userId'),
            facility: formData.selectedFacilityCode,
            workCenter: formData.plant,
            line: formData.line,
            department: formData.department,
            style: formData.style,
            severity: formData.severity,
            type: formData.nptType,
            reason: formData.nptReason,
            noOfWorkStationImpacted: formData.workstationImpact,
            empCode: this.storage.getItem('currentEmpId'),
            empName: this.storage.getItem('currentEmpName'),
            minsLostPerWorkStation: Number(formData.minsLostPerWorkstation),
            totalLostMinute:
              Number(formData.minsLostPerWorkstation) *
              Number(formData.workstationImpact),
            productCategory: formData.productCategory,
            customer: formData.customer,
            comment: formData.comment,
          },
          FAC.API_URL + FAC.NPT
        )
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Reported Successfully');
              this.form.reset();
              this.storage.setItem('navtitle', 'Reports List');
              this.router.navigate(['/fpt/npt/list']);
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
    } else {
      if (!this.categories.includes(formData?.productCategory)) {
        this.form.patchValue({ productCategory: '' });
      }
      this.notificationService.info('Info', 'Enter Required Details');
    }
  }
  report(): void {
    const formData: any = this.form.value;
    if (
      this.form.valid &&
      this.categories.includes(formData?.productCategory)
    ) {

     const nptcategories: { [key: string]: string } = {
    Mechanical: 'INTERNAL',
    Production: 'INTERNAL',
    Technical: 'INTERNAL', 
    Quality: 'INTERNAL',
    Cutting: 'INTERNAL',
    'Store - Fabric': 'EXTERNAL',
    'Store - Trims': 'EXTERNAL',
    Embellishment: 'INTERNAL',
    Washing: 'EXTERNAL', 
    Planning: 'EXTERNAL',
    HR: 'INTERNAL',
    IE: 'INTERNAL',
    Packing: 'INTERNAL',
    Management: 'EXTERNAL',
    CBD: 'INTERNAL',
    'Natural Disaster': 'EXTERNAL',
    IT: 'EXTERNAL',
    Sampling: 'EXTERNAL',
    Sourcing: 'EXTERNAL'
      }
      this.apiService
        .addData(
          {
            userId: this.storage.getItem('userId'),
            facility: formData.selectedFacilityCode,
            workCenter: formData.plant,
            line: formData.line,
            department: formData.department,
            style: formData.style,
            severity: formData.severity,
            type: formData.nptType,
            reason: formData.nptReason,
            noOfWorkStationImpacted: formData.workstationImpact,
            empCode: this.storage.getItem('currentEmpId'),
            empName: this.storage.getItem('currentEmpName'),
            minsLostPerWorkStation: Number(formData.minsLostPerWorkstation),
            totalLostMinute:
              Number(formData.minsLostPerWorkstation) *
              Number(formData.workstationImpact),
            productCategory: formData.productCategory,
            customer: formData.customer,
            comment: formData.comment,
          },
          FAC.API_URL + FAC.NPT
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
  groupStyles(data: any[]) {
    data.forEach((item) => {
      this.styles.add(item.styleNumber);
    });
  }
  /**
   * Groups data by factory, then by oldPlant, and collects unique lines for each plant.
   * Returns an object: { [factory]: { [oldPlant]: string[] } }
   */
  /**
   * Groups data by factory, then by oldPlant, and collects unique lines for each plant.
   * Also collects the 'tity' (severy tity) for each line.
   * Returns an object: { [factory]: { [oldPlant]: { [line]: tity } } }
   */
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
  onDepartmentChange(): void {
    const selectedDept = this.form.get('department')?.value;
    this.filteredNptReasons = this.nptReasons[selectedDept] || [];
    this.form.patchValue({ nptReason: '' }); // Reset NPT Reason when department changes
  }

  /**
   * Calculates severity (Low, Mid, High) based on line type and mins lost per workstation.
   * @param lineType - string, e.g. 'Big', 'Modular', etc.
   * @param minsLostPerWorkstation - number
   * @returns 'Low' | 'Mid' | 'High'
   */
  calculateSeverity(
    lineType: string,
    minsLostPerWorkstation: number
  ): 'low' | 'medium' | 'high' {
    // Define the MP values for each line type
    const mpTable: { [key: string]: number } = {
      Big: 68,
      Modular: 34,
      Denim: 60,
      Small: 50,
      AW: 34,
      Dancing: 12,
    };

    const mp = mpTable[lineType];
    if (!mp) return 'low';

    const lowThreshold = mp * 0.1;
    const midThreshold = mp * 0.2;

    if (minsLostPerWorkstation < lowThreshold) {
      return 'low';
    } else if (
      minsLostPerWorkstation >= lowThreshold &&
      minsLostPerWorkstation <= midThreshold
    ) {
      return 'medium';
    } else {
      return 'high';
    }
  }
}
