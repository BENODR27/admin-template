import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFindingsPageComponent } from './update-findings-page.component';

describe('UpdateFindingsPageComponent', () => {
  let component: UpdateFindingsPageComponent;
  let fixture: ComponentFixture<UpdateFindingsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateFindingsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateFindingsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
