import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitywiseSubLocationComponent } from './facilitywise-sub-location.component';

describe('FacilitywiseSubLocationComponent', () => {
  let component: FacilitywiseSubLocationComponent;
  let fixture: ComponentFixture<FacilitywiseSubLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitywiseSubLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitywiseSubLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
