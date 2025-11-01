import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagAuditingPageComponent } from './red-tag-auditing-page.component';

describe('RedTagAuditingPageComponent', () => {
  let component: RedTagAuditingPageComponent;
  let fixture: ComponentFixture<RedTagAuditingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagAuditingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagAuditingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
