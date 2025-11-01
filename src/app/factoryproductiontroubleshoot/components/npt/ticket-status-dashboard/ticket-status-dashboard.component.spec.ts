import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketStatusDashboardComponent } from './ticket-status-dashboard.component';

describe('TicketStatusDashboardComponent', () => {
  let component: TicketStatusDashboardComponent;
  let fixture: ComponentFixture<TicketStatusDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketStatusDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketStatusDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
