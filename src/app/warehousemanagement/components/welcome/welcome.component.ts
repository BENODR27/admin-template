import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import { ApiService } from '../../../shared/services/api/api.service';
import Swal from 'sweetalert2';
import { CustomApiService } from '../../services/custom-api.service';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { Store } from '@ngrx/store';
import { selectWarehouses } from '../../store/warehouse/warehouse.selectors';
import { loadWarehouses } from '../../store/warehouse/warehouse.actions';
import { StateManagerService } from '../../services/state-manager/state-manager.service';

@Component({
  selector: 'app-welcome',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent implements OnInit {
  teams: any; // Array to hold team data
  isModalVisible = false;
  warehouses: any[] = [];
  facilities: any[] = [];
  selectedWarehouse: string | null = null;
  selectedFacility: string | null = null;

  constructor(
    public authService: AuthService,
    private localStorage: LocalStorageService,
    private stateManager: StateManagerService
  ) {
    this.stateManager.getWarehouses$().subscribe((warehouses) => {
      this.warehouses = warehouses;
    });
  }

  ngOnInit() {
    // Mock facilities, replace with API/store if needed
    this.facilities = [
      { id: '1', name: 'CF1' },
      { id: '2', name: 'CF2' },
    ];
    // Load from localStorage if exists
    this.selectedWarehouse = this.localStorage.getItem('selectedWarehouse');
    this.selectedFacility = this.localStorage.getItem('selectedFacility');
  }

  showReleaseNotes() {
    this.isModalVisible = true;
  }

  closeModal() {
    this.isModalVisible = false;
  }

  onWarehouseChange(event: any) {
    this.selectedWarehouse = event.target.value;
    this.localStorage.setItem('selectedWarehouse', this.selectedWarehouse);
  }

  onFacilityChange(event: any) {
    this.selectedFacility = event.target.value;
    this.localStorage.setItem('selectedFacility', this.selectedFacility);
  }
}
