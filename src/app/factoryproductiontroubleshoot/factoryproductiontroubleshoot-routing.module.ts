import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportChallengeComponent } from './components/report-challenge/report-challenge.component';
import { ResolveChallengeComponent } from './components/resolve-challenge/resolve-challenge.component';
import { ChallengesReportComponent } from './components/challenges-report/challenges-report.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { ListNptComponent } from './components/npt/list-npt/list-npt.component';
import { AddNptComponent } from './components/npt/add-npt/add-npt.component';
import { TicketStatusDashboardComponent } from './components/npt/ticket-status-dashboard/ticket-status-dashboard.component';
import { ResolutionDashboardComponent } from './components/npt/resolution-dashboard/resolution-dashboard.component';
import { LineAllocatorComponent } from './components/npt/line-allocator/line-allocator.component';
import { ManagerCrudComponent } from './components/npt/manager-crud/manager-crud.component';
import { ExecutiveCrudComponent } from './components/npt/executive-crud/executive-crud.component';
import { ListUsersComponent } from './components/npt/list-users/list-users.component';
import { AddUserComponent } from './components/npt/add-user/add-user.component';
import { LineAllocatorBatchComponent } from './components/npt/line-allocator-batch/line-allocator-batch.component';
import { LineUpdatorBatchComponent } from './components/npt/line-updator-batch/line-updator-batch.component';

const routes: Routes = [
  {
    path: 'welcome',
    component: WelcomeComponent,
    data: { title: 'Welcome - NPT' },
  },

  {
    path: 'report/challenge',
    component: ReportChallengeComponent,
    data: { title: 'Challenge - Troubleshoot' },
  },
  {
    path: 'resolve/challenge',
    component: ResolveChallengeComponent,
    data: { title: 'CAPA - Troubleshoot' },
  },
  {
    path: 'challenges/report/list',
    component: ChallengesReportComponent,
    data: { title: 'Report - Troubleshoot' },
  },
  // NPT routes
  {
    path: 'npt/line-allocator',
    component: LineAllocatorComponent,
    data: { title: 'Line - Allocator - NPT' },
  },
  {
    path: 'npt/line-updator-batch',
    component: LineUpdatorBatchComponent,
    data: { title: 'Line - Updator- BATCH - NPT' },
  },
  {
    path: 'npt/line-allocator-batch',
    component: LineAllocatorBatchComponent,
    data: { title: 'Line - Allocator - Batch - NPT' },
  },
  {
    path: 'npt/ie-manager',
    component: ManagerCrudComponent,
    data: { title: 'Manager - Customize' },
  },
  {
    path: 'npt/ie-executive',
    component: ExecutiveCrudComponent,
    data: { title: 'Executive - Customize' },
  },
  {
    path: 'npt/list',
    component: ListNptComponent,
    data: { title: 'List - NPT' },
  },
  {
    path: 'npt/add',
    component: AddNptComponent,
    data: { title: 'Add - NPT' },
  },
  {
    path: 'npt/user/list',
    component: ListUsersComponent,
    data: { title: 'List - USERS' },
  },
  {
    path: 'npt/user/add',
    component: AddUserComponent,
    data: { title: 'Add - USER' },
  },
  {
    path: 'npt/ticket-status',
    component: TicketStatusDashboardComponent,
    data: { title: 'Ticket Status - NPT' },
  },
  {
    path: 'npt/resolution',
    component: ResolutionDashboardComponent,
    data: { title: 'Resolution - NPT' },
  },
  //End NPT routes
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FactoryproductiontroubleshootRoutingModule {}
