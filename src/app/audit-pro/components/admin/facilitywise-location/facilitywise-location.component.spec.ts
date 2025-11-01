import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitywiseLocationComponent } from './facilitywise-location.component';

describe('FacilitywiseLocationComponent', () => {
  let component: FacilitywiseLocationComponent;
  let fixture: ComponentFixture<FacilitywiseLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitywiseLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitywiseLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
