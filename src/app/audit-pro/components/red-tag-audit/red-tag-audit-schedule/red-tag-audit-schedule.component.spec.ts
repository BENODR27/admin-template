import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagAuditScheduleComponent } from './red-tag-audit-schedule.component';

describe('RedTagAuditScheduleComponent', () => {
  let component: RedTagAuditScheduleComponent;
  let fixture: ComponentFixture<RedTagAuditScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagAuditScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagAuditScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
