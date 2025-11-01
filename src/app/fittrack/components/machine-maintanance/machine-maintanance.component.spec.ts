import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineMaintananceComponent } from './machine-maintanance.component';

describe('MachineMaintananceComponent', () => {
  let component: MachineMaintananceComponent;
  let fixture: ComponentFixture<MachineMaintananceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MachineMaintananceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineMaintananceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
