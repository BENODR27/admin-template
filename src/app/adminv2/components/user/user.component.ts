import { Component } from '@angular/core';
import { ApiService } from '../../../shared/services/api/api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ADMIN_API_CONSTANTS as AAC } from '../../constants/admin-api.constants';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  datas: any[] = [];
  roles: any[] = [];
  form: FormGroup;
  selectedroles: number[] = [];
  selecteduserId: number = 0;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService
  ) {
    this.form = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      employeeName: ['', Validators.required],
      role: [''],
    });
  }
  ngOnInit(): void {
    this.fetchAllUsers();
    this.fetchAllRoles();
  }
  onRoleChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const value = parseInt(checkbox.value, 10);

    if (checkbox.checked) {
      this.selectedroles.push(value);
    } else {
      this.selectedroles = this.selectedroles.filter((id) => id !== value);
    }
    console.log('Selected roles:', this.selectedroles);
  }

  isSelected(roleId: number): boolean {
    return this.selectedroles.includes(roleId);
  }
  fetchAllUsers() {
    this.apiService.getDatas(AAC.API_URL + AAC.USERS).subscribe({
      next: (response) => {
        this.datas = response.result;

        console.log('Filtered Data:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }
  fetchAllRoles() {
    this.apiService.getDatas(AAC.API_URL + AAC.ROLES).subscribe({
      next: (response) => {
        this.roles = response.result;
        console.log('Filtered Data:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }
  create() {
    const formData: any = this.form.value;
    const payload = {
      employeeCode: formData.username,
      employeeName: formData.employeeName,
      authCode: formData.password,
      roleIds: this.selectedroles,
    };
    this.apiService
      .addData(payload, AAC.API_URL + '/users/register')
      .subscribe({
        next: (response) => {
          if (response.status == 200) {
            Swal.fire({
              title: 'Good job!',
              timer: 1000,
              text: 'Datas fetched Successfully!',
              icon: 'success',
            });
          } else {
            Swal.fire({
              title: 'Failure!',
              timer: 1000,
              text: 'Something went wrong!',
              icon: 'error',
            });
          }
          console.log('Filtered Data:', response);
          this.fetchAllUsers();
        },
        error: (error) => {
          console.error('Error:', error);
        },
      });
  }
  update() {
    const formData: any = this.form.value;
    const payload = {
      employeeCode: formData.username,
      authCode: formData.password,
      roleIds: this.selectedroles,
    };
    this.apiService
      .updateData(this.selecteduserId, payload, AAC.API_URL + '/users/register')
      .subscribe({
        next: (response) => {
          if (response.status == 200) {
            Swal.fire({
              title: 'Good job!',
              timer: 1000,
              text: 'Datas fetched Successfully!',
              icon: 'success',
            });
          } else {
            Swal.fire({
              title: 'Failure!',
              timer: 1000,
              text: 'Something went wrong!',
              icon: 'error',
            });
          }
          console.log('Filtered Data:', response);
          this.fetchAllUsers();
        },
        error: (error) => {
          console.error('Error:', error);
        },
      });
  }
  onEdit(row: any) {
    console.log(row);
    this.selecteduserId = row?.id;
    this.form.patchValue({
      username: row?.employeeCode,
      password: row?.authCode,
    });
    this.selectedroles = Array.isArray(row?.roles)
      ? row.roles.map((p: any) => p.id)
      : [];
  }
}
