import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TechticketRoutingModule } from './techticket-routing.module';
import { ReportIssueComponent } from './components/report-issue/report-issue.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QrScannerComponent } from '../shared/components/qr-scanner/qr-scanner.component';

@NgModule({
  declarations: [ReportIssueComponent],
  imports: [
    QrScannerComponent,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TechticketRoutingModule,
  ],
})
export class TechticketModule {}
