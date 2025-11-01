import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'; // Validators added
import { ApiService } from '../../../shared/services/api/api.service';
import { brands, TABLES } from '../../constants/static-datas.constants';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-marker',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './marker.component.html',
  styleUrls: ['./marker.component.css'],
})
export class MarkerComponent {
  tables: any[] = [];
  form: FormGroup;
  styles: Set<string> = new Set();
  pos: Set<string> = new Set();
  colors: Set<string> = new Set();
  orderStyles: any[] = [];
  capaFields: any[] = [];
  brands: any = brands;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    private localStorageService: LocalStorageService,
    private router: Router
  ) {
    this.tables = TABLES;

    // Initialize the form with controls for dropdowns and radio buttons
    this.form = this.formBuilder.group({
      brand: ['', Validators.required],
      table: ['', Validators.required],
      style: ['', Validators.required],
      color: ['', Validators.required],
      po: ['', Validators.required],
      fabricGroup: ['', Validators.required],
      cutNumber: ['', Validators.required],
      Ratio: ['', Validators.required],
      GainLine: ['', Validators.required],
      NoOfParts: ['', Validators.required],
      NotchMark: ['', Validators.required],
      CutMark: ['', Validators.required],
      DotMark: ['', Validators.required],
      MarkerPrint: ['', Validators.required],
      MarkerWidthAgainstFabricWidth: ['', Validators.required],
    });
  }

  fetchvwOrderStyles(params: string = ''): void {
    const { brand } = this.form.value;
    let filter = params == '' ? `?CustomerCode=${brand}` : params;
    this.apiService
      .getDatasByFilter(filter, CQCAC.API_URL + CQCAC.vwOrderStyles)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.styles.clear();
          this.pos.clear();
          this.colors.clear();
          this.orderStyles = response.result;
          response.result.forEach((order: any) => {
            this.styles.add(order.StyleNumber);
            this.pos.add(order.OrderRef);
            this.colors.add(order.Color);
          });
        }
      });
  }
  splitCamelCase(label: string): string {
    return label.replace(/([a-z])([A-Z])/g, '$1 $2');
  }
  checkStyle(): void {
    const typedStyle = this.form.value.style;
    if (
      typedStyle &&
      !Array.from(this.styles).some((style) => style.includes(typedStyle))
    ) {
      console.log('Style not found in the available styles');
      const { brand } = this.form.value;
      let filter = `?CustomerCode=${brand}&StyleNumber=${typedStyle}`;
      this.fetchvwOrderStyles(filter);
    }
  }
  // Submit function to handle form submission
  onSubmit(): void {
    if (this.form.valid) {
      // console.log('Form Data:', this.form.value);

      const batchArray = this.createBatchArray(this.form.value);
      this.apiService
        .createBatch(batchArray, CQCAC.API_URL + CQCAC.Marker)
        .subscribe({
          next: (response) => {
            if (response?.result) {
              console.log(response?.result);
              this.notificationService.info('Success', 'Inserted Successfully');
              console.log(this.form.get('table')?.value);
              this.localStorageService.setItem(
                'cqcMarkerData',
                JSON.stringify({
                  table: this.form.get('table')?.value,
                  style: this.form.get('style')?.value,
                  po: this.form.get('po')?.value,
                  fabricGroup: this.form.get('fabricGroup')?.value,
                  cutNumber: this.form.get('cutNumber')?.value,
                  color: this.form.get('color')?.value,
                })
              );
              const incorrectEntries = response?.result
                .filter((item: any) => item.Status === 'Incorrect')
                .map((item: any) => item.SL_NO);
              this.localStorageService.setItem(
                'incorrectEntries',
                incorrectEntries
              );
              this.form.reset();
              if (this.capaFields.length > 0) {
                this.localStorageService.setItem(
                  'cqccapaFields',
                  this.capaFields
                );
                this.router.navigate(['/cqc/marker/capa']);
              } else {
                this.router.navigate(['/cqc/spreading'], {
                  queryParams: { type: 'spreading' }, // Example parameters
                });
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
      'Ratio',
      'GainLine',
      'NoOfParts',
      'NotchMark',
      'CutMark',
      'DotMark',
      'MarkerPrint',
      'MarkerWidthAgainstFabricWidth',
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
        Color: formData.color,
        Parameter: field,
        Status: formData[field], // You can set the status as per your logic
        CAPA: null, // Change based on your requirement
        PO: formData.po,
        Marker_CutNumber: formData.cutNumber,
        Shift: null, // Example: You can dynamically set the shift
        Fabric_Group: formData.fabricGroup,
      };

      batchArray.push(entry);
    });

    return batchArray;
    // Create an object for each entry in the batch
  }
}
