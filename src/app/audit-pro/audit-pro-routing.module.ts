import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FacilityComponent } from './components/admin/facility/facility.component';
import { FacilityDepartmentComponent } from './components/admin/facility-department/facility-department.component';
import { FacilitywiseLocationComponent } from './components/admin/facilitywise-location/facilitywise-location.component';
import { FacilitywiseSubLocationComponent } from './components/admin/facilitywise-sub-location/facilitywise-sub-location.component';
import { FacilitywiseUserMappingComponent } from './components/admin/facilitywise-user-mapping/facilitywise-user-mapping.component';
import { FaciltyShiftComponent } from './components/admin/facilty-shift/facilty-shift.component';
import { QuestionComponent } from './components/admin/question/question.component';
import { QuestionGroupComponent } from './components/admin/question-group/question-group.component';
import { QuestionGroupMappingComponent } from './components/admin/question-group-mapping/question-group-mapping.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { ReportComponent } from './components/report/report.component';
import { LibraryCategoryComponent } from './components/library/library-category/library-category.component';
import { LibrarySectionComponent } from './components/library/library-section/library-section.component';
import { LibraryHomeComponent } from './components/library/library-home/library-home.component';
import { AuditComponent } from './components/6s-audit/audit/audit.component';
import { AuditScheduleComponent } from './components/6s-audit/audit-schedule/audit-schedule.component';
import { RedTagAuditComponent } from './components/red-tag-audit/red-tag-audit/red-tag-audit.component';
import { RedTagAuditScheduleComponent } from './components/red-tag-audit/red-tag-audit-schedule/red-tag-audit-schedule.component';
import { AuditingPageComponent } from './components/6s-audit/auditing-page/auditing-page.component';
import { SubLocationReportComponent } from './components/6s-audit/sub-location-report/sub-location-report.component';
import { SummaryReportComponent } from './components/6s-audit/summary-report/summary-report.component';
import { ViewAuditPageComponent } from './components/6s-audit/view-audit-page/view-audit-page.component';
import { UpdateFindingsPageComponent } from './components/6s-audit/update-findings-page/update-findings-page.component';
import { UpdateCorrectiveActionsPageComponent } from './components/6s-audit/update-corrective-actions-page/update-corrective-actions-page.component';
import { RedTagAuditingPageComponent } from './components/red-tag-audit/red-tag-auditing-page/red-tag-auditing-page.component';
import { RedTagSummaryReportComponent } from './components/red-tag-audit/red-tag-summary-report/red-tag-summary-report.component';
import { RedTagViewAuditPageComponent } from './components/red-tag-audit/red-tag-view-audit-page/red-tag-view-audit-page.component';
import { RedTagUpdateFindingsPageComponent } from './components/red-tag-audit/red-tag-update-findings-page/red-tag-update-findings-page.component';
import { RedTagUpdateCorrectiveActionsPageComponent } from './components/red-tag-audit/red-tag-update-corrective-actions-page/red-tag-update-corrective-actions-page.component';
import { SectionGalleryComponent } from './components/library/section-gallery/section-gallery.component';
import { FacilitywiseLineComponent } from './components/admin/facilitywise-line/facilitywise-line.component';
import { LinesSummaryReportComponent } from './components/6s-audit/lines-summary-report/lines-summary-report.component';
import { RedTagLinesSummaryReportComponent } from './components/red-tag-audit/red-tag-lines-summary-report/red-tag-lines-summary-report.component';

const routes: Routes = [
  //common
  { path: 'dashboard', component: DashboardComponent },
  { path: 'welcome', component: WelcomeComponent },
  { path: 'report', component: ReportComponent },
  //admin
  { path: 'admin/facility', component: FacilityComponent },
  { path: 'admin/facility-department', component: FacilityDepartmentComponent },
  {
    path: 'admin/facilitywise-location',
    component: FacilitywiseLocationComponent,
  },
  {
    path: 'admin/facilitywise-sub-location',
    component: FacilitywiseSubLocationComponent,
  },
  {
    path: 'admin/facilitywise-user-mapping',
    component: FacilitywiseUserMappingComponent,
  },
  { path: 'admin/facility-shift', component: FaciltyShiftComponent },
  { path: 'admin/facility-line', component: FacilitywiseLineComponent },

  { path: 'admin/question', component: QuestionComponent },
  { path: 'admin/question-group', component: QuestionGroupComponent },
  {
    path: 'admin/question-group-mapping',
    component: QuestionGroupMappingComponent,
  },
  //library
  { path: 'library/home', component: LibraryHomeComponent },
  { path: 'library/category', component: LibraryCategoryComponent },
  { path: 'library/section', component: LibrarySectionComponent },
  { path: 'library/section/gallery', component: SectionGalleryComponent },

  //6s audit
  { path: '6s/audit', component: AuditComponent },
  { path: '6s/auditing-page', component: AuditingPageComponent },
  { path: '6s/audit-schedule', component: AuditScheduleComponent },
  // { path: '6s/sub-location-report', component: SubLocationReportComponent },
  { path: '6s/summary-report', component: SummaryReportComponent },
  {
    path: '6s/linewise/summary-report',
    component: LinesSummaryReportComponent,
  },

  { path: '6s/view-audit', component: ViewAuditPageComponent },
  { path: '6s/update-findings', component: UpdateFindingsPageComponent },
  {
    path: '6s/update-corrective-actions',
    component: UpdateCorrectiveActionsPageComponent,
  },

  //red tag audit
  { path: 'red-tag/audit', component: RedTagAuditComponent },
  { path: 'red-tag/auditing-page', component: RedTagAuditingPageComponent },
  { path: 'red-tag/audit-schedule', component: RedTagAuditScheduleComponent },
  // {
  //   path: 'red-tag/sub-location-report',
  //   component: SubLocationReportComponent,
  // }, // to be changed
  {
    path: 'red-tag/linewise/summary-report',
    component: RedTagLinesSummaryReportComponent,
  },
  { path: 'red-tag/summary-report', component: RedTagSummaryReportComponent },

  { path: 'red-tag/view-audit', component: RedTagViewAuditPageComponent },
  {
    path: 'red-tag/update-findings',
    component: RedTagUpdateFindingsPageComponent,
  },
  {
    path: 'red-tag/update-corrective-actions',
    component: RedTagUpdateCorrectiveActionsPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuditProRoutingModule {}
