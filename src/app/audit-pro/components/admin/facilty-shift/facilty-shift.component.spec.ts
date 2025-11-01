import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaciltyShiftComponent } from './facilty-shift.component';

describe('FaciltyShiftComponent', () => {
  let component: FaciltyShiftComponent;
  let fixture: ComponentFixture<FaciltyShiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaciltyShiftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaciltyShiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
