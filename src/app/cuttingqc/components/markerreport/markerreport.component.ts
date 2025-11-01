import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CQC_API_CONSTANTS as CQCAC } from '../../constants/cqc-api.constants';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { ApiService } from '../../../shared/services/api/api.service';
import { TABLES } from '../../constants/static-datas.constants';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';

@Component({
  selector: 'app-markerreport',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './markerreport.component.html',
  styleUrl: './markerreport.component.css',
})
export class MarkerreportComponent {
  allstyles: any[] = [];
  datas: any[] = [];
  form: FormGroup;
  tables: any[] = [];
  styles: Set<string> = new Set();
  pos: Set<string> = new Set();
  markerCutNumbers: Set<string> = new Set();

  constructor(
    private notificationService: NotificationService,
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private localStorageService: LocalStorageService
  ) {
    this.form = this.formBuilder.group({
      fromDate: [''],
      toDate: [''],
      tableno: [''],
      style: [''],
      po: [''],
      markerCutNumber: [''],
    });
    this.tables = TABLES;
  }
  ngOnInit(): void {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ fromDate: today, toDate: today });
    this.fetchvwOrderStyles();
  }
  fetchvwOrderStyles(): void {
    const { tableno, fromDate, toDate } = this.form.value;
    const filterParams = {
      fromDate: fromDate,
      toDate: toDate,
      Facility: this.localStorageService.getItem('cqcFacility'),
      Table_Number: tableno || null,
    };
    const queryParams = this.buildQueryString(filterParams);
    this.apiService
      .getDatasByFilter(queryParams, CQCAC.API_URL + CQCAC.Marker)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.styles.clear();
          this.pos.clear();
          this.markerCutNumbers.clear();

          this.allstyles = response?.result ?? [];
          response.result.forEach((order: any) => {
            this.styles.add(order.Style);
            this.pos.add(order.PO);
            this.markerCutNumbers.add(order.Marker_CutNumber);
          });
        }
      });
  }
  filterStyles(): void {
    const { tableno } = this.form.value;
    this.markerCutNumbers.clear();
    this.pos.clear();
    this.styles.clear();
    this.form.patchValue({ style: '', po: '', markerCutNumber: '' });

    if (tableno != '') {
      this.allstyles.forEach((order: any) => {
        if (tableno && order.Table_Number === tableno) {
          this.styles.add(order.Style);
          this.markerCutNumbers.add(order.Marker_CutNumber);
          this.pos.add(order.PO);
        }
      });
    } else {
      this.allstyles.forEach((order: any) => {
        this.styles.add(order.Style);
        this.markerCutNumbers.add(order.Marker_CutNumber);
        this.pos.add(order.PO);
      });
    }
  }
  filtercutNumber(): void {
    const { style } = this.form.value;
    this.markerCutNumbers.clear();
    this.pos.clear();
    this.form.patchValue({ po: '', markerCutNumber: '' });

    this.allstyles.forEach((order: any) => {
      if (style && order.Style === style) {
        this.markerCutNumbers.add(order.Marker_CutNumber);
        this.pos.add(order.PO);
      }
    });
    console.log(this.pos);
  }
  filterPO(): void {
    const { markerCutNumber } = this.form.value;
    this.pos.clear();
    this.form.patchValue({ po: '' });

    this.allstyles.forEach((order: any) => {
      if (markerCutNumber && order.Marker_CutNumber === markerCutNumber) {
        this.pos.add(order.PO);
      }
    });
    console.log(this.pos);
  }
  fetchCollections(): void {
    const { fromDate, toDate, tableno, style, po, markerCutNumber } =
      this.form.value;
    const filterParams = {
      Facility: this.localStorageService.getItem('cqcFacility'),
      fromDate: fromDate || null,
      toDate: toDate || null,
      Table_Number: tableno || null,
      Style: style || null,
      PO: po || null,
      Marker_CutNumber: markerCutNumber || null,
    };
    const queryParams = this.buildQueryString(filterParams);
    this.apiService
      .getDatasByFilter(queryParams, CQCAC.API_URL + CQCAC.Marker)
      .subscribe((response) => {
        if (response?.result.length <= 0) {
          this.notificationService.error('No Results', 'No Data Found!');
          this.datas = [];
        } else {
          this.datas = response?.result || [];
        }
      });
  }
  private buildQueryString(params: Record<string, any>): string {
    const queryString = Object.entries(params)
      .filter(([_, value]) => value !== null && value !== undefined)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&');

    return queryString ? `?${queryString}` : '';
  }
}
