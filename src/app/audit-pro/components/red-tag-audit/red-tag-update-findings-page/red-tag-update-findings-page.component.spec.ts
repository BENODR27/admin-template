import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagUpdateFindingsPageComponent } from './red-tag-update-findings-page.component';

describe('RedTagUpdateFindingsPageComponent', () => {
  let component: RedTagUpdateFindingsPageComponent;
  let fixture: ComponentFixture<RedTagUpdateFindingsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagUpdateFindingsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagUpdateFindingsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
