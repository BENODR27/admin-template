import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../../../../shared/services/api/api.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { AUDIT_PRO_API_CONSTANTS as EXP } from '../../../constants/audit-pro-api.constants';
import { ChartPieDemoComponent } from '../../../../shared/components/chart-pie-demo/chart-pie-demo.component';

@Component({
  selector: 'app-red-tag-lines-summary-report',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    ChartPieDemoComponent,
  ],
  templateUrl: './red-tag-lines-summary-report.component.html',
  styleUrl: './red-tag-lines-summary-report.component.css',
})
export class RedTagLinesSummaryReportComponent {
  form: FormGroup;
  datas: any;
  audits: any[] = [];
  groupedData: any[] = [];
  uniqueLines: string[] = [];
  totalScore: number = 0;
  percentage: number = 0;
  lineTotals: Record<string, number> = {};
  linePercentages: Record<string, number> = {};
  scheduleId: any;
  endPoint = EXP.API_URL + EXP.AURedTagAuditSchedule;
  chartParams = {
    chartLabels: [] as string[],
    chartColors: [] as string[],
    chartData: [] as number[],
  };
  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    private notificationService: NotificationService,
    public localStorage: LocalStorageService,
    private route: ActivatedRoute
  ) {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
    });
    this.scheduleId = this.localStorage.getItem('AURedTagScheduleID');
  }

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.apiService
      .getDataById(this.scheduleId, this.endPoint)
      .subscribe((response) => {
        this.datas = response?.result || [];
        this.fetchAudits();
      });
  }

  fetchAudits(): void {
    const query = `?scheduleId=${this.scheduleId}`;
    this.apiService
      .getDatasByFilter(query, EXP.API_URL + EXP.AURedTagAudit)
      .subscribe((response) => {
        this.audits = response?.result || [];
        this.processGroupedData();
        this.calculateTotals();
        this.calculateLineTotals();
      });
  }

  processGroupedData(): void {
    if (!this.audits?.length) return;

    // Get all unique lines
    const linesSet = new Set<string>();
    this.audits.forEach((a) => {
      if (a.line?.name) linesSet.add(a.line.name);
    });
    this.uniqueLines = Array.from(linesSet);

    // Group by location
    const grouped = new Map<string, any>();
    this.audits.forEach((audit) => {
      const locationName = audit.location?.name || 'Unknown';
      if (!grouped.has(locationName)) {
        grouped.set(locationName, {
          location: locationName,
          lines: {},
        });
      }
      grouped.get(locationName).lines[audit.line?.name || 'N/A'] =
        audit.netScore || 0;
    });

    this.groupedData = Array.from(grouped.values());
  }

  calculateTotals(): void {
    if (!this.audits?.length) {
      this.totalScore = 0;
      this.percentage = 0;
      return;
    }

    this.totalScore = this.audits.reduce(
      (sum, audit) => sum + (audit.netScore || 0),
      0
    );

    const totalPossible = this.audits.length * 4;
    this.percentage = (this.totalScore / totalPossible) * 100;
  }
  calculateLineTotals(): void {
    this.lineTotals = {};
    this.linePercentages = {};

    // ✅ Sort line names numerically (Line 1, Line 2, Line 3, etc.)
    const sortedLines = [...this.uniqueLines].sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, ''), 10);
      const numB = parseInt(b.replace(/\D/g, ''), 10);
      return numA - numB;
    });
    this.uniqueLines = sortedLines;
    // ✅ Calculate totals and percentages per line
    sortedLines.forEach((line) => {
      const lineAudits = this.audits.filter((a) => a.line?.name === line);
      const total = lineAudits.reduce((sum, a) => sum + (a.netScore || 0), 0);
      this.lineTotals[line] = total;

      const possible = lineAudits.length * 4;
      this.linePercentages[line] = possible > 0 ? (total / possible) * 100 : 0;
    });

    // ✅ Prepare chart data
    const lineNames = Object.keys(this.linePercentages);
    const lineValues = Object.values(this.linePercentages);

    // ✅ Color scheme based on performance
    const lineColors = lineValues.map((value) => {
      if (value >= 90) return '#28a745'; // Green
      if (value >= 70) return '#ffc107'; // Yellow
      if (value >= 50) return '#fd7e14'; // Orange
      return '#dc3545'; // Red
    });

    // ✅ Assign chart parameters for <app-chart-pie-demo>
    this.chartParams = {
      chartLabels: lineNames,
      chartColors: lineColors,
      chartData: lineValues,
    };
  }
}
