import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../../shared/services/local-storage/local-storage.service';
import Swal from 'sweetalert2';
import { CustomApiService } from '../../services/custom-api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../factoryproductiontroubleshoot/constants/fpt-api.constants';
import { CQC_API_CONSTANTS as CQCAC } from '../../../cuttingqc/constants/cqc-api.constants';
import { AUTH_API_CONSTANTS } from '../../constants/auth-api.constants';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css',
})
export class SigninComponent {
  empcode = '';
  username = '';
  password = '';
  errorMessage = '';
  empName = '';
  facility = 'Digital Transformation';
  facilities: any;
  isAuthOn = false;
  authCode = null;
  enteredCode = '';
  isAuthenticated = true;
  constructor(
    private authService: AuthService,
    private router: Router,
    private localStorageService: LocalStorageService,
    private cusApiService: CustomApiService
  ) {}
  onCodeChange() {
    console.log(this.enteredCode);
    if (this.enteredCode === this.authCode) {
      this.isAuthenticated = true;
    } else {
      this.isAuthenticated = false;
      Swal.fire({
        title: 'PERMISSION DENIED',
        text: 'WRONG SECURITY CODE',
        icon: 'error',
      });
    }
  }

  fetchFacilities(): void {
    this.cusApiService
      .getDatas(CQCAC.API_URL + CQCAC.ProductionFactoryLine)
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
        } else {
        }
      });
  }
  getFacilities(): any {
    return Object.keys(this.facilities).sort();
  }
  onSubmit() {
    // Remove leading zeros from username
    const sanitizedUsername = this.username.replace(/^0+/, '');

    this.authService.loginv2(sanitizedUsername, this.password).subscribe({
      next: (response: any) => {
        if (response.status === 200) {
          this.localStorageService.setItem('loginvia', '/auth/signin');

          Swal.fire({
            title: 'Success',
            timer: 1000,
            text: `Welcome to STYX ${response?.result?.employeeName || ''}`,
            icon: 'success',
          });
          console.log(response);
          this.localStorageService.setItem(
            'currentEmpName',
            response?.result?.employeeName
          );

          this.localStorageService.setItem('currentEmpId', sanitizedUsername);
          this.localStorageService.setItem('selectedFacility', this.facility);
          this.localStorageService.setItem('username', sanitizedUsername);
          this.localStorageService.setItem('userId', response?.result?.id);

          this.localStorageService.setItem('token', response.token);
          const userRoles = response.result.roles.map((role: any) => role.name); // Extract role names
          const userPermissions = response.result.roles.flatMap((role: any) =>
            role.permissions.map((permission: any) => permission.name)
          );

          this.localStorageService.setItem('roles', JSON.stringify(userRoles));
          this.localStorageService.setItem(
            'permissions',
            JSON.stringify(userPermissions)
          );
          this.authService.setRoles(userRoles);
          this.authService.setPermissions(userPermissions);

          this.router.navigate(['/admin/welcome']);
        } else if (response.status === 500) {
          Swal.fire({
            title: 'Wrong Credentials',
            timer: 2000,
            text: response.message,
            icon: 'warning',
          });
        } else {
          this.errorMessage = response.message || 'Login failed';
        }
      },
      error: () => {
        this.errorMessage = 'Invalid username or password';
      },
    });
    // }
  }
}
