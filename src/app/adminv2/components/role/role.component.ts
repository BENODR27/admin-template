import { Component } from '@angular/core';
import { ApiService } from '../../../shared/services/api/api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ADMIN_API_CONSTANTS as AAC } from '../../constants/admin-api.constants';

@Component({
  selector: 'app-role',
  standalone: false,
  templateUrl: './role.component.html',
  styleUrl: './role.component.css',
})
export class RoleComponent {
  datas: any[] = [];
  permissions: any[] = [];
  form: FormGroup;
  selectedPermissions: number[] = [];
  selectedRoleId: number = 0;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService
  ) {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      permissionId: [[]],
    });
  }

  ngOnInit(): void {
    this.fetchAllRoles();
    this.fetchAllPermissions();
  }

  fetchAllRoles() {
    this.apiService.getDatas(AAC.API_URL + AAC.ROLES).subscribe({
      next: (response) => {
        this.datas = response.result;
        console.log('Roles:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  fetchAllPermissions() {
    this.apiService.getDatas(AAC.API_URL + AAC.PERMISSIONS).subscribe({
      next: (response) => {
        this.permissions = response.result;
        console.log('Permissions:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  create() {
    const formData = this.form.value;
    const payload = {
      name: formData.name,
      permissionIds: this.selectedPermissions, // Use the array of selected permissions
    };

    this.apiService.addData(payload, AAC.API_URL + AAC.ROLES).subscribe({
      next: (response) => {
        console.log('Role Created:', response);
        Swal.fire({
          title: 'Success!',
          text: 'Role created successfully!',
          icon: 'success',
          timer: 1500,
        });
        this.fetchAllRoles();
      },
      error: (error) => {
        console.error('Error:', error);
        Swal.fire({
          title: 'Error!',
          text: 'Something went wrong!',
          icon: 'error',
          timer: 1500,
        });
      },
    });
  }
  update() {
    if (this.selectedRoleId != 0) {
      const formData = this.form.value;
      const payload = {
        name: formData.name,
        permissionIds: this.selectedPermissions, // Use the array of selected permissions
      };

      this.apiService
        .updateData(this.selectedRoleId, payload, AAC.API_URL + AAC.ROLES)
        .subscribe({
          next: (response) => {
            console.log('Role Created:', response);
            Swal.fire({
              title: 'Success!',
              text: 'Role created successfully!',
              icon: 'success',
              timer: 1500,
            });
            this.fetchAllRoles();
          },
          error: (error) => {
            console.error('Error:', error);
            Swal.fire({
              title: 'Error!',
              text: 'Something went wrong!',
              icon: 'error',
              timer: 1500,
            });
          },
        });
    }
  }
  onPermissionChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const value = parseInt(checkbox.value, 10);

    if (checkbox.checked) {
      this.selectedPermissions.push(value); // Add permission ID to array
    } else {
      this.selectedPermissions = this.selectedPermissions.filter(
        (id) => id !== value
      ); // Remove permission ID from array
    }
    console.log('Selected Permissions:', this.selectedPermissions);
  }

  isSelected(permissionId: number): boolean {
    return this.selectedPermissions.includes(permissionId);
  }
  onEdit(row: any, permissionId?: any) {
    this.selectedRoleId = row?.id; // Store the selected role ID
    this.form.patchValue({
      name: row?.name,
    });
    // Set selectedPermissions to the permissions of the selected role
    this.selectedPermissions = Array.isArray(row?.permissions)
      ? row.permissions.map((p: any) => p.id)
      : [];
  }
}
