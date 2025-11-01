import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubLocationReportComponent } from './sub-location-report.component';

describe('SubLocationReportComponent', () => {
  let component: SubLocationReportComponent;
  let fixture: ComponentFixture<SubLocationReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubLocationReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubLocationReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
