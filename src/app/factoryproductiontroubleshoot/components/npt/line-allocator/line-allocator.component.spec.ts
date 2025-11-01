import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineAllocatorComponent } from './line-allocator.component';

describe('LineAllocatorComponent', () => {
  let component: LineAllocatorComponent;
  let fixture: ComponentFixture<LineAllocatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineAllocatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LineAllocatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
