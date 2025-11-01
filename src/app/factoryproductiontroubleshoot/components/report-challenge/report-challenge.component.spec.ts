import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportChallengeComponent } from './report-challenge.component';

describe('ReportChallengeComponent', () => {
  let component: ReportChallengeComponent;
  let fixture: ComponentFixture<ReportChallengeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportChallengeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportChallengeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
