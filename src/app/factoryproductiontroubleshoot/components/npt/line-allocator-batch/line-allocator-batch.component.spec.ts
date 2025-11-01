import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineAllocatorBatchComponent } from './line-allocator-batch.component';

describe('LineAllocatorBatchComponent', () => {
  let component: LineAllocatorBatchComponent;
  let fixture: ComponentFixture<LineAllocatorBatchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineAllocatorBatchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LineAllocatorBatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
