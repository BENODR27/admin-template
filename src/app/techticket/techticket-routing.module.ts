import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportIssueComponent } from './components/report-issue/report-issue.component';
import { ResolveIssueComponent } from './components/resolve-issue/resolve-issue.component';
import { AdminResolveComponent } from './components/admin-resolve/admin-resolve.component';
import { WelcomeComponent } from './components/welcome/welcome.component';

const routes: Routes = [
  {
    path: 'welcome',
    component: WelcomeComponent,
    data: { title: 'Welcome - Tech Ticket' },
  },

  {
    path: 'report/issue',
    component: ReportIssueComponent,
    data: { title: 'Report - Tech Ticket' },
  },
  {
    path: 'resolve/issue',
    component: ResolveIssueComponent,
    data: { title: 'List - Tech Ticket' },
  },
  {
    path: 'admin/resolve/:id',
    component: AdminResolveComponent,
    data: { title: 'View - Tech Ticket' },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TechticketRoutingModule {}
