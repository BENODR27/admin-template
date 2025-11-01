import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { UserComponent } from './components/user/user.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RoleComponent } from './components/role/role.component';
import { PermissionComponent } from './components/permission/permission.component';

@NgModule({
  declarations: [UserComponent, RoleComponent, PermissionComponent],
  imports: [CommonModule, AdminRoutingModule, ReactiveFormsModule],
})
export class AdminModule {}
