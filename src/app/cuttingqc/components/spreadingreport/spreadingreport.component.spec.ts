import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpreadingreportComponent } from './spreadingreport.component';

describe('SpreadingreportComponent', () => {
  let component: SpreadingreportComponent;
  let fixture: ComponentFixture<SpreadingreportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpreadingreportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpreadingreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
