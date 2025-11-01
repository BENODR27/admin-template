import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../../shared/services/api/api.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';

@Component({
  selector: 'app-section-gallery',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './section-gallery.component.html',
  styleUrl: './section-gallery.component.css',
})
export class SectionGalleryComponent {
  datas: any[] = [];
  isEditMode = false;
  categoryId: number | null = null;

  constructor(
    private apiService: ApiService,
    private localStorage: LocalStorageService
  ) {
    this.categoryId = this.localStorage.getItem('AUCategoryID');
  }

  ngOnInit(): void {
    this.fetchSections();
  }

  fetchSections(): void {
    const queryParams = `?categoryId=${this.categoryId}`;
    this.apiService
      .getDatasByFilter(queryParams, EXP.API_URL + EXP.AULibrarySection)
      .subscribe((response) => {
        this.datas = response?.result || [];
      });
  }


}
