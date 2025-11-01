import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpreadingcapaComponent } from './spreadingcapa.component';

describe('SpreadingcapaComponent', () => {
  let component: SpreadingcapaComponent;
  let fixture: ComponentFixture<SpreadingcapaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpreadingcapaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpreadingcapaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
