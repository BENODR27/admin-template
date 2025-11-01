import { Component } from '@angular/core';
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

@Component({
  selector: 'app-welcome',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  teams: any; // Array to hold team data
  isModalVisible = false;

  constructor(private router: Router, public authService: AuthService) {}

  showReleaseNotes() {
    this.isModalVisible = true;
  }

  closeModal() {
    this.isModalVisible = false;
  }
}
