import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopicTasksComponent } from './topic-tasks.component';

describe('TopicTasksComponent', () => {
  let component: TopicTasksComponent;
  let fixture: ComponentFixture<TopicTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicTasksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopicTasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
