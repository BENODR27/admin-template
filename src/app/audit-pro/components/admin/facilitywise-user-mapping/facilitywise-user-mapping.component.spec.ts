import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitywiseUserMappingComponent } from './facilitywise-user-mapping.component';

describe('FacilitywiseUserMappingComponent', () => {
  let component: FacilitywiseUserMappingComponent;
  let fixture: ComponentFixture<FacilitywiseUserMappingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitywiseUserMappingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitywiseUserMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
