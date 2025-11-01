import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarkerreportComponent } from './markerreport.component';

describe('MarkerreportComponent', () => {
  let component: MarkerreportComponent;
  let fixture: ComponentFixture<MarkerreportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarkerreportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarkerreportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
