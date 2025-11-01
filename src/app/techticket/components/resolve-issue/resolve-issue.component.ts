import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../shared/services/api/api.service';
import { NotificationService } from '../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { TT_API_CONSTANTS as TTAC } from '../../constants/tt-api.constants';
import { CommonModule } from '@angular/common';
import { AdminResolveComponent } from '../admin-resolve/admin-resolve.component';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../auth/services/auth.service';
@Component({
  selector: 'app-resolve-issue',
  imports: [
    RouterModule,
    CommonModule,
    AdminResolveComponent,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './resolve-issue.component.html',
  styleUrl: './resolve-issue.component.css',
})
export class ResolveIssueComponent {
  selectedTicket: any = {};
  currentDept: any = null;
  form: FormGroup; // Reactive form instance
  facilities: any = {};
  savedFilters: {
    fromDate?: string;
    toDate?: string;
    facility?: string;
    status?: string;
    tickettype?: string;
  } | null = null;
  masterdatas: any;
  category: string = 'assigned';
  constructor(
    private formBuilder: FormBuilder,

    private apiService: ApiService,
    private notificationService: NotificationService,
    private storage: LocalStorageService,
    public authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      fromDate: [''],
      toDate: [''],
      selectedFacility: [''],
      tickettype: [''],
      ticketStatus: ['New Ticket'],
    });
    this.savedFilters = this.storage.getItem('tt-filters');

    if (this.savedFilters) {
      this.form.patchValue(this.savedFilters);
    }
  }
  ngOnInit(): void {
    this.fetchFacilities();
    this.category = this.authService.hasPermission('TT-RESOLVE')
      ? 'assigned'
      : 'created';
    // const today = new Date().toISOString().split('T')[0];
    // this.form.patchValue({ fromDate: today, toDate: today });
    if (
      this.authService.hasPermission('superadmin') ||
      this.authService.hasPermission('TT-ADMIN')
    ) {
    } else if (this.authService.hasPermission('Trendz Cordinator (Self)')) {
      this.currentDept = 'Trendz Cordinator (Self)';
    } else if (this.authService.hasPermission('Trouble shoot team')) {
      this.currentDept = 'Trouble shoot team';
    } else if (this.authService.hasPermission('Development Team')) {
      this.currentDept = 'Development Team';
    } else if (this.authService.hasPermission('Asset Optimization team')) {
      this.currentDept = 'Asset Optimization team';
    } else if (this.authService.hasPermission('Monitoring - Sustaining team')) {
      this.currentDept = 'Monitoring - Sustaining team';
    }

    this.fetchTTMasterDatas();
  }
  fetchFacilities(): void {
    this.apiService
      .getDatas(TTAC.API_URL + TTAC.ProductionFactoryLine)
      .subscribe((response) => {
        if (response.result.length > 0) {
          const facilitiesMap = new Map<string, string[]>();

          response.result.forEach((item: any) => {
            if (!facilitiesMap.has(item.Facility)) {
              facilitiesMap.set(item.Facility, []);
            }
            facilitiesMap.get(item.Facility)?.push(item.Line);
          });

          const facilitiesObject = Object.fromEntries(facilitiesMap);

          this.facilities = facilitiesObject;
          console.log(this.facilities);
        } else {
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  fetchTTMasterDatas(): void {
    const { fromDate, toDate, selectedFacility, ticketStatus, tickettype } =
      this.form.value;

    // Dynamically build query parameters
    // Save filter values to local storage
    const queryParams: any = {
      fromDate: fromDate || null,
      toDate: toDate || null,
      facility: selectedFacility || null,
      status: ticketStatus,
      tickettype: tickettype,
    };
    this.storage.setItem('tt-filters', queryParams);

    if (this.category == 'created') {
      queryParams.createdBy = this.storage.getItem('userId');
    } else {
      this.currentDept ? (queryParams.dept = this.currentDept) : null;
    }

    // Filter out null or empty values
    const filter = Object.keys(queryParams)
      .filter((key) => queryParams[key])
      .map(
        (key, index) => `${index === 0 ? '?' : '&'}${key}=${queryParams[key]}`
      )
      .join('');

    this.apiService
      .getDatasByFilter(filter, TTAC.API_URL + TTAC.TTMasterData)
      .subscribe((response) => {
        if (response.result.length > 0) {
          this.masterdatas = response.result;
          console.log(this.masterdatas);
        } else {
          this.masterdatas = [];
          this.notificationService.error('No Results', 'No Data Found!');
        }
      });
  }
  setSelectedTicket(data: any): void {
    this.selectedTicket = data;
  }
}
