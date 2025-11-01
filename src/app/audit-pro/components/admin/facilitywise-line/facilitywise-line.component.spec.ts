import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitywiseLineComponent } from './facilitywise-line.component';

describe('FacilitywiseLineComponent', () => {
  let component: FacilitywiseLineComponent;
  let fixture: ComponentFixture<FacilitywiseLineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacilitywiseLineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitywiseLineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
