import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'; // Validators added
import { ApiService } from '../../../shared/services/api/api.service';
import { TABLES } from '../../constants/static-datas.constants';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-spreading',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './spreading.component.html',
  styleUrls: ['./spreading.component.css'],
})
export class SpreadingComponent {
  type: any = null;
  tables: any[] = [];
  form: FormGroup;
  styles: Set<string> = new Set();
  pos: Set<string> = new Set();
  colors: Set<string> = new Set();
  orderStyles: any[] = [];
  cqcMarkerData: any = {};
  capaFields: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorageService: LocalStorageService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe((params) => {
      this.type = params['type'] ?? null;
    });
    this.tables = TABLES;
    if (this.type) {
      this.cqcMarkerData = JSON.parse(
        this.localStorageService.getItem('cqcMarkerData') ?? '{}'
      );
    }

    // Initialize the form with controls for dropdowns and radio buttons
    this.form = this.formBuilder.group({
      Date: [new Date().toISOString().split('T')[0], Validators.required],
      table: [this.cqcMarkerData?.table ?? '', Validators.required],
      style: [this.cqcMarkerData?.style ?? '', Validators.required],
      po: [this.cqcMarkerData?.po ?? '', Validators.required],
      fabricGroup: [this.cqcMarkerData?.fabricGroup ?? '', Validators.required],
      cutNumber: [this.cqcMarkerData?.cutNumber ?? '', Validators.required],
      maincolor: [this.cqcMarkerData?.color ?? '', Validators.required],

      Fabric: ['', Validators.required],
      color: ['', Validators.required],
      FaceSide: ['', Validators.required],
      FabricDitrection: ['', Validators.required],
      PlyAlignmentHeight: ['', Validators.required],
      Plytension: ['', Validators.required],
      SelvedgeAlignment: ['', Validators.required],
      Bowing: ['', Validators.required],
      layerstartEndalign: ['', Validators.required],
      NarrowMaterial: ['', Validators.required],
      UnevenSpreading: ['', Validators.required],
      Splicingjoints: ['', Validators.required],
      ShadeSeparation: ['', Validators.required],
    });
    this.fetchvwOrderStyles();
  }
  private buildQueryString(params: Record<string, any>): string {
    const queryString = Object.entries(params)
      .filter(([_, value]) => value !== null && value !== undefined)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&');

    return queryString ? `?${queryString}` : '';
  }
  fetchvwOrderStyles(): void {
    const { table, Date } = this.form.value;
    const filterParams = {
      fromDate: Date,
      toDate: Date,

      Facility: this.localStorageService.getItem('cqcFacility'),
      Table_Number: table || null,
    };
    const queryParams = this.buildQueryString(filterParams);
    this.apiService
      .getDatasByFilter(queryParams, CQCAC.API_URL + CQCAC.Marker)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.styles.clear();
          this.pos.clear();
          this.colors.clear();
          this.orderStyles = response.result;
          console.log(response.result);
          response.result.forEach((order: any) => {
            this.styles.add(order.Style);
            this.pos.add(order.PO);
            this.colors.add(order.Color);
          });
        }
      });
  }
  splitCamelCase(label: string): string {
    return label.replace(/([a-z])([A-Z])/g, '$1 $2');
  }
  // Submit function to handle form submission
  onSubmit(): void {
    if (this.form.valid) {
      // console.log('Form Data:', this.form.value);

      const batchArray = this.createBatchArray(this.form.value);
      this.apiService
        .createBatch(batchArray, CQCAC.API_URL + CQCAC.Spreading)
        .subscribe({
          next: (response) => {
            if (response?.status === 200 && response?.result) {
              this.notificationService.info('Success', 'Inserted Successfully');
              const incorrectEntries = response?.result
                .filter((item: any) => item.Status === 'Incorrect')
                .map((item: any) => item.SL_NO);
              this.localStorageService.setItem(
                'incorrectEntries',
                incorrectEntries
              );
              this.form.reset();
              this.localStorageService.removeItem('cqcMarkerData');

              if (this.capaFields.length > 0) {
                this.localStorageService.setItem(
                  'cqccapaFields',
                  this.capaFields
                );
                this.router.navigate(['/cqc/spreading/capa']);
              } else {
                this.router.navigate(['/cqc/spreading/report']);
              }
            }
          },
          error: (error) => {
            this.notificationService.error('Wrong Details', error, 3000);
          },
        });
      // Here you can handle your batch submission logic
      console.log('Batch Array:', batchArray);
    } else {
      console.log('Form is invalid');
    }
  }
  createBatchArray(formData: any) {
    const batchArray: any = [];

    const additionalFields = [
      'Fabric',
      'color',
      'FaceSide',
      'FabricDitrection',
      'PlyAlignmentHeight',
      'Plytension',
      'SelvedgeAlignment',
      'Bowing',
      'layerstartEndalign',
      'NarrowMaterial',
      'UnevenSpreading',
      'Splicingjoints',
      'ShadeSeparation',
    ];
    additionalFields.forEach((field) => {
      if (formData[field] == 'Incorrect') {
        this.capaFields.push(field);
        console.log('c');
      }
      const entry = {
        Employee_ID: this.localStorageService.getItem('currentEmpId'), // You can change this according to your logic
        Facility: this.localStorageService.getItem('cqcFacility'), // Change based on logic
        Date: new Date().toISOString(),
        Table_Number: formData.table,
        Style: formData.style,
        Color: formData?.maincolor,
        Parameter: field,
        Status: formData[field], // You can set the status as per your logic
        CAPA: null, // Change based on your requirement
        PO: formData.po,
        Spreading_CutNumber: formData.cutNumber,
        Shift: null, // Example: You can dynamically set the shift
        Fabric_Group: formData.fabricGroup,
      };

      batchArray.push(entry);
    });
    return batchArray;
    // Create an object for each entry in the batch
  }
}
