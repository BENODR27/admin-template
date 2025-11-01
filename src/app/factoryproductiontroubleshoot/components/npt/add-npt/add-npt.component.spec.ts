import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNptComponent } from './add-npt.component';

describe('AddNptComponent', () => {
  let component: AddNptComponent;
  let fixture: ComponentFixture<AddNptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
