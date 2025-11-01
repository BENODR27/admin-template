import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilityDepartmentComponent } from './facility-department.component';

describe('FacilityDepartmentComponent', () => {
  let component: FacilityDepartmentComponent;
  let fixture: ComponentFixture<FacilityDepartmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilityDepartmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilityDepartmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
