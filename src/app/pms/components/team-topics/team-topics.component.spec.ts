import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamTopicsComponent } from './team-topics.component';

describe('TeamTopicsComponent', () => {
  let component: TeamTopicsComponent;
  let fixture: ComponentFixture<TeamTopicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamTopicsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamTopicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
