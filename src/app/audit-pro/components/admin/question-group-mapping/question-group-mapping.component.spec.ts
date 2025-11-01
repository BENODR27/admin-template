import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionGroupMappingComponent } from './question-group-mapping.component';

describe('QuestionGroupMappingComponent', () => {
  let component: QuestionGroupMappingComponent;
  let fixture: ComponentFixture<QuestionGroupMappingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionGroupMappingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionGroupMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
