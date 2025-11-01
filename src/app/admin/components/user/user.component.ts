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

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService
  ) {
    this.form = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: [''],
    });
  }
  ngOnInit(): void {
    this.fetchAllUsers();
    this.fetchAllRoles();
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
    this.apiService
      .addData(
        {
          password: formData.password,
          username: formData.username,
          roleIds: [formData.role],
        },
        AAC.API_URL + '/users/register'
      )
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
  onEdit(username: string, password: string, role: any) {
    this.form.patchValue({
      username: username,
      password: password,
      role: role,
    });
  }
}
