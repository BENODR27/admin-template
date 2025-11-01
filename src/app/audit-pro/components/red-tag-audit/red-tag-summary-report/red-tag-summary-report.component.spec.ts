import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagSummaryReportComponent } from './red-tag-summary-report.component';

describe('RedTagSummaryReportComponent', () => {
  let component: RedTagSummaryReportComponent;
  let fixture: ComponentFixture<RedTagSummaryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagSummaryReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagSummaryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
