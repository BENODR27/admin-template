import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolutionDashboardComponent } from './resolution-dashboard.component';

describe('ResolutionDashboardComponent', () => {
  let component: ResolutionDashboardComponent;
  let fixture: ComponentFixture<ResolutionDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResolutionDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolutionDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
