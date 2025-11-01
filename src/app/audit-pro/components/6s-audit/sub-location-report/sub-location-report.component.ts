import { Component } from '@angular/core';
import { TableUtil } from '../../../../shared/utils/table-util';

@Component({
  selector: 'app-sub-location-report',
  imports: [],
  templateUrl: './sub-location-report.component.html',
  styleUrl: './sub-location-report.component.css',
})
export class SubLocationReportComponent {
  exportTable(): void {
    TableUtil.exportTableToExcel('sourcingAsnTable', 'SourcingAsnReport');
  }
}
