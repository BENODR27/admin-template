import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagLinesSummaryReportComponent } from './red-tag-lines-summary-report.component';

describe('RedTagLinesSummaryReportComponent', () => {
  let component: RedTagLinesSummaryReportComponent;
  let fixture: ComponentFixture<RedTagLinesSummaryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagLinesSummaryReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagLinesSummaryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
