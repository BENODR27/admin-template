import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarkercapaComponent } from './markercapa.component';

describe('MarkercapaComponent', () => {
  let component: MarkercapaComponent;
  let fixture: ComponentFixture<MarkercapaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarkercapaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarkercapaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
