import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCorrectiveActionsPageComponent } from './update-corrective-actions-page.component';

describe('UpdateCorrectiveActionsPageComponent', () => {
  let component: UpdateCorrectiveActionsPageComponent;
  let fixture: ComponentFixture<UpdateCorrectiveActionsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateCorrectiveActionsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateCorrectiveActionsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
