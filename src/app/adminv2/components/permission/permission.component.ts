import { Component } from '@angular/core';
import { ApiService } from '../../../shared/services/api/api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ADMIN_API_CONSTANTS as AAC } from '../../constants/admin-api.constants';
@Component({
  selector: 'app-permission',
  standalone: false,
  templateUrl: './permission.component.html',
  styleUrl: './permission.component.css',
})
export class PermissionComponent {
  datas: any[] = [];
  form: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService
  ) {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      appname: ['', Validators.required],
      description: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    this.fetchAllPermissions();
  }
  fetchAllPermissions() {
    this.apiService.getDatas(AAC.API_URL + AAC.PERMISSIONS).subscribe({
      next: (response) => {
        this.datas = response.result;
        console.log('Filtered Data:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }
  create() {
    const formData: any = this.form.value;
    this.apiService.addData(formData, AAC.API_URL + AAC.PERMISSIONS).subscribe({
      next: (response) => {
        // if(response.status==200){
        //   Swal.fire({
        //     title: 'Good job!',
        //     timer: 1000,
        //     text: 'Datas fetched Successfully!',
        //     icon: 'success',
        //   });
        // }else{
        //   Swal.fire({
        //     title: 'Failure!',
        //     timer: 1000,
        //     text: 'Something went wrong!',
        //     icon: 'error',
        //   });
        // }
        console.log('Filtered Data:', response);
        this.fetchAllPermissions();
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }
  deletePermission(permissionId: number) {
    this.apiService
      .deleteData(permissionId, AAC.API_URL + AAC.PERMISSIONS)
      .subscribe({
        next: (response) => {
          this.fetchAllPermissions();
        },
        error: (error) => {
          console.error('Error:', error);
        },
      });
  }
  onEdit(data: any) {
    this.form.patchValue({
      name: data?.name,
      application: data?.appname,
    });
  }
}
