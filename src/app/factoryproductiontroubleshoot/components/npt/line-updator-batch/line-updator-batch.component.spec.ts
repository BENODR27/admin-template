import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineUpdatorBatchComponent } from './line-updator-batch.component';

describe('LineUpdatorBatchComponent', () => {
  let component: LineUpdatorBatchComponent;
  let fixture: ComponentFixture<LineUpdatorBatchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineUpdatorBatchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LineUpdatorBatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
