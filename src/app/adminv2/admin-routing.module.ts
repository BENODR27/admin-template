import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './components/user/user.component';
import { RoleComponent } from './components/role/role.component';
import { PermissionComponent } from './components/permission/permission.component';
import { ApplicationsComponent } from '../shared/components/applications/applications.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { ThemeComponent } from '../shared/components/theme/theme.component';
import { UtildashComponent } from './components/utildash/utildash.component';
import { ErrorLogsComponent } from './components/error-logs/error-logs.component';
import { EmployeesComponent } from './components/employees/employees.component';

const routes: Routes = [
  { path: 'user', component: UserComponent },
  { path: 'role', component: RoleComponent },
  { path: 'permission', component: PermissionComponent },
  { path: 'welcome', component: WelcomeComponent },
  { path: 'theme', component: ThemeComponent },

  {
    path: 'applications',
    component: ApplicationsComponent,
  },
  {
    path: 'webutil',
    component: UtildashComponent,
  },
  {
    path: 'error/logs',
    component: ErrorLogsComponent,
  },
  {
    path: 'employees',
    component: EmployeesComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
