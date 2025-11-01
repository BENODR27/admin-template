import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyGymActivityComponent } from './my-gym-activity.component';

describe('MyGymActivityComponent', () => {
  let component: MyGymActivityComponent;
  let fixture: ComponentFixture<MyGymActivityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyGymActivityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyGymActivityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
