import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FactoryproductiontroubleshootRoutingModule } from './factoryproductiontroubleshoot-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ReportChallengeComponent } from './components/report-challenge/report-challenge.component';
import { ChallengesReportComponent } from './components/challenges-report/challenges-report.component';
import { ResolveChallengeComponent } from './components/resolve-challenge/resolve-challenge.component';
import { ListNptComponent } from './components/npt/list-npt/list-npt.component';
import { AddNptComponent } from './components/npt/add-npt/add-npt.component';
import { TicketStatusDashboardComponent } from './components/npt/ticket-status-dashboard/ticket-status-dashboard.component';
import { ResolutionDashboardComponent } from './components/npt/resolution-dashboard/resolution-dashboard.component';
import { LineAllocatorComponent } from './components/npt/line-allocator/line-allocator.component';
import { ExecutiveCrudComponent } from './components/npt/executive-crud/executive-crud.component';
import { ManagerCrudComponent } from './components/npt/manager-crud/manager-crud.component';
import { AddUserComponent } from './components/npt/add-user/add-user.component';
import { ListUsersComponent } from './components/npt/list-users/list-users.component';
import { LineAllocatorBatchComponent } from './components/npt/line-allocator-batch/line-allocator-batch.component';
import { LineUpdatorBatchComponent } from './components/npt/line-updator-batch/line-updator-batch.component';

@NgModule({
  declarations: [
    ReportChallengeComponent,
    ChallengesReportComponent,
    ResolveChallengeComponent,
    TicketStatusDashboardComponent,
    ResolutionDashboardComponent,
    ListNptComponent,
    AddNptComponent,
    LineAllocatorComponent,
    ExecutiveCrudComponent,
    ManagerCrudComponent,
    AddUserComponent,
    ListUsersComponent,
    LineAllocatorBatchComponent,
    LineUpdatorBatchComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule,
    FactoryproductiontroubleshootRoutingModule,
  ],
})
export class FactoryproductiontroubleshootModule {}
