import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinesSummaryReportComponent } from './lines-summary-report.component';

describe('LinesSummaryReportComponent', () => {
  let component: LinesSummaryReportComponent;
  let fixture: ComponentFixture<LinesSummaryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinesSummaryReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinesSummaryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
