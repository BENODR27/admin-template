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
import { PMS_API_CONSTANTS as PAC } from '../../constants/pms-api.constants';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { AiChatComponent } from "../../../shared/components/ai/ai-chat/ai-chat.component";


@Component({
  selector: 'app-welcome',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink, AiChatComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  form: FormGroup; // Reactive form instance
  teams: any; // Array to hold team data
  isModalVisible = false;

  constructor(
    private cusApiService: CustomApiService,
    private localStorageService: LocalStorageService,
    private formBuilder: FormBuilder,
    private router: Router,
    public authService: AuthService
  ) {
    // this.fetchTeams();
    this.form = this.formBuilder.group({
      Team: ['', Validators.required],
    });
    if (this.authService.hasPermission('Development Team - PMS')) {
      this.localStorageService.setItem('pmsTeamId', 1);
    } else if (this.authService.hasPermission('New Projects Team - PMS')) {
      this.localStorageService.setItem('pmsTeamId', 2);
    } else if (
      this.authService.hasPermission('Monitoring - Sustaining team - PMS')
    ) {
      this.localStorageService.setItem('pmsTeamId', 3);
    } else if (
      this.authService.hasPermission('Asset Optimization team - PMS')
    ) {
      this.localStorageService.setItem('pmsTeamId', 4);
    } else if (this.authService.hasPermission('Trouble shoot team - PMS')) {
      this.localStorageService.setItem('pmsTeamId', 5);
    }
  }
  // fetchTeams(): void {
  //   this.cusApiService
  //     .getDatas(PAC.API_URL + PAC.Teams)
  //     .subscribe((response) => {
  //       if (response.result.length > 0) {
  //         this.teams = response?.result ?? [];
  //       }
  //     });
  // }
  // onChange() {
  //   this.localStorageService.setItem('pmsTeamId', this.form.get('Team')?.value);
  // }
  onSubmit() {
    this.router.navigate(['/pms/tasks']);
  }

  showReleaseNotes() {
    this.isModalVisible = true;
  }

  closeModal() {
    this.isModalVisible = false;
  }
}
