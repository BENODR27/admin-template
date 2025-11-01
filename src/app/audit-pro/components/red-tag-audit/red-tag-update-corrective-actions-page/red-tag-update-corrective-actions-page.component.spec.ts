import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagUpdateCorrectiveActionsPageComponent } from './red-tag-update-corrective-actions-page.component';

describe('RedTagUpdateCorrectiveActionsPageComponent', () => {
  let component: RedTagUpdateCorrectiveActionsPageComponent;
  let fixture: ComponentFixture<RedTagUpdateCorrectiveActionsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagUpdateCorrectiveActionsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagUpdateCorrectiveActionsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
