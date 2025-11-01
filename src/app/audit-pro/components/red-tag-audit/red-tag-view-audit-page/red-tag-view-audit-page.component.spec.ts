import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagViewAuditPageComponent } from './red-tag-view-audit-page.component';

describe('RedTagViewAuditPageComponent', () => {
  let component: RedTagViewAuditPageComponent;
  let fixture: ComponentFixture<RedTagViewAuditPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagViewAuditPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagViewAuditPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
