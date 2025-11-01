import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentTasksComponent } from './department-tasks.component';

describe('DepartmentTasksComponent', () => {
  let component: DepartmentTasksComponent;
  let fixture: ComponentFixture<DepartmentTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentTasksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentTasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
