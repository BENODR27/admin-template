import { Component } from '@angular/core';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
import {
  ActivatedRoute,
  Router,
  RouterEvent,
  RouterLink,
} from '@angular/router';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { ApiService } from '../../../../shared/services/api/api.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-library-home',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './library-home.component.html',
  styleUrl: './library-home.component.css',
})
export class LibraryHomeComponent {
  datas: any[] = [];
  teamId: any = null;
  isEditMode: boolean = false;
  editingTeamId: string | null = null;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.fetchDatas();
    console.log(this.datas);
  }
  fetchDatas(): void {
    this.apiService
      .getDatasByFilter('', EXP.API_URL + EXP.AULibraryCategory)
      .subscribe((response) => {
        this.datas = response.result || [];
      });
  }
}
