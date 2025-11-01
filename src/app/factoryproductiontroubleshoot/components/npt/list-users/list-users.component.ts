import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../../shared/services/api/api.service';
import { FPT_API_CONSTANTS as FAC } from '../../../constants/fpt-api.constants';
import { NotificationService } from '../../../../shared/services/notification/notification.service';

@Component({
  selector: 'app-list-users',
  standalone: false,
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.css',
})
export class ListUsersComponent {
  datas: any[] = [];
  roles: any[] = [];
  form: FormGroup;
  ENDPOINT = FAC.API_URL + FAC.NPTUSER;
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {
    this.form = this.formBuilder.group({
      empCode: ['', Validators.required],
      empName: ['', Validators.required],
      role: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    this.fetchAllUsers();
    // this.fetchAllRoles();
  }
  fetchAllUsers() {
    this.apiService.getDatas(this.ENDPOINT).subscribe({
      next: (response) => {
        console.log(response);
        if (response.status == 200 && response?.result.length > 0) {
          this.datas = response?.result;
        } else {
          this.datas = [];

          this.notificationService.info('Message', 'No Data Found');
        }
      },
      error: (error) => {
        this.notificationService.error('Message', 'Some thing went wrong');
      },
    });
  }

  create() {
    const formData: any = this.form.value;
    this.apiService.addData(formData, this.ENDPOINT).subscribe({
      next: (response) => {
        if (response.status == 200) {
          this.notificationService.info('Success', 'Added Successfully');
        } else {
          this.notificationService.info('Message', 'No Data Found');
        }
        this.fetchAllUsers();
      },
      error: (error) => {
        this.notificationService.error('Message', 'Some thing went wrong');
      },
    });
  }
  onEdit(data: any) {
    this.form.patchValue({
      empCode: data?.empCode,
      empName: data?.empName,
      role: data?.role,
    });
  }
  onDelete(row: any) {
    this.apiService.deleteData(row?.id, this.ENDPOINT).subscribe({
      next: (response) => {
        this.fetchAllUsers();

        this.notificationService.info('Success', 'Deleted Successfully');
      },
      error: (error) => {
        this.notificationService.error('Wrong Details', error, 3000);
      },
    });
  }
}
