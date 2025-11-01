import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpreadingComponent } from './spreading.component';

describe('SpreadingComponent', () => {
  let component: SpreadingComponent;
  let fixture: ComponentFixture<SpreadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpreadingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpreadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
