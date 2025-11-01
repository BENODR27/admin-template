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
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  empcode = '';
  username = '';
  password = '';
  errorMessage = '';
  empName = '';
  facility = '';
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

  checkUser() {
    if (this.empcode.startsWith('0')) {
      this.empcode = this.empcode.substring(1);
    }

    this.cusApiService
      .login(
        {
          empCode: this.empcode,
        },
        AUTH_API_CONSTANTS.WU_API_URL + AUTH_API_CONSTANTS.LOGIN_AUTH
      )
      .subscribe({
        next: (response: any) => {
          this.fetchFacilities();
          console.log(response);
          // Decode the base64 encoded response

          if (response.status === 200) {
            const decodedResponse = JSON.parse(atob(response.result));
            response.result = decodedResponse;
            this.empName = response?.result?.employeeName;
            this.isAuthOn = response?.result?.isAuthOn ?? false;
            if (this.isAuthOn) {
              this.isAuthenticated = false;
              this.authCode = response?.result?.authCode;
            }
            Swal.fire({
              title: 'Success',
              timer: 1000,
              text: 'VERIFIED',
              icon: 'success',
            });
            console.log(response);
            this.localStorageService.setItem('currentEmpId', this.empcode);
            this.localStorageService.setItem('currentEmpName', this.empName);
          } else {
            Swal.fire({
              title: 'Wrong Credentials',
              timer: 3000,
              text: response.message,
              icon: 'warning',
            });
          }
        },
        error: () => {},
      });
    // }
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
          this.facilities = facilitiesMap.size > 0 ? facilitiesObject : null;
        } else {
        }
      });
  }
  getFacilities(): any {
    return Object.keys(this.facilities)?.sort();
  }
  onSubmit() {
    if (this.facility == '') {
      Swal.fire({
        title: 'Error',
        text: 'Please select a facility',
        icon: 'error',
      });
      return;
    }
    this.localStorageService.setItem('selectedFacility', this.facility);

    if (this.username == '' || this.password == '') {
      Swal.fire({
        title: 'Error',
        text: 'Please enter valid username and password',
        icon: 'error',
      });
      return;
    }
    console.log(this.username);
    // if (
    //   false &&
    //   this.username == 'cfai@UAPP-admin' &&
    //   this.password == 'qwerty123'
    // ) {
    //   Swal.fire({
    //     title: 'God Mode',
    //     timer: 2000,
    //     text: 'Welcome back creator',
    //     icon: 'success',
    //   });
    //   this.localStorageService.setItem('username', this.username);

    //   this.localStorageService.setItem('token', '');
    //   let Roles: any[] = [];
    //   const userRoles = Roles.map((role: any) => role.name);
    //   const userPermissions = Roles.flatMap((role: any) =>
    //     role.permissions.map((permission: any) => permission.name)
    //   ); // Extract permissions names

    //   // Save roles and permissions to localStorage
    //   this.localStorageService.setItem('roles', JSON.stringify(userRoles));
    //   this.localStorageService.setItem(
    //     'permissions',
    //     JSON.stringify(userPermissions)
    //   );

    //   // Set roles and permissions in AuthService
    //   this.authService.setRoles(userRoles);
    //   this.authService.setPermissions(userPermissions);

    //   // Navigate to the target page
    //   // this.router.navigate(['/wms/fabric/receive']);
    //   this.router.navigate(['/wms/welcome']);
    // } else {
    this.authService.login(this.username, this.password).subscribe({
      next: (response: any) => {
        if (response.status === 200) {
          Swal.fire({
            title: 'Success',
            timer: 1000,
            text: response.message,
            icon: 'success',
          });
          console.log(response);
          this.localStorageService.setItem('username', this.username);
          this.localStorageService.setItem('userId', response?.result?.id);

          this.localStorageService.setItem('token', response.token);
          const userRoles = response.result.roles.map((role: any) => role.name); // Extract role names
          const userPermissions = response.result.roles.flatMap((role: any) =>
            role.permissions.map((permission: any) => permission.name)
          ); // Extract permissions names

          // Save roles and permissions to localStorage
          this.localStorageService.setItem('roles', JSON.stringify(userRoles));
          this.localStorageService.setItem(
            'permissions',
            JSON.stringify(userPermissions)
          );

          // Set roles and permissions in AuthService
          this.authService.setRoles(userRoles);
          this.authService.setPermissions(userPermissions);
          this.localStorageService.setItem('loginvia', '/auth/login');

          // Navigate to the target page
          // this.router.navigate(['/wms/fabric/receive']);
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
