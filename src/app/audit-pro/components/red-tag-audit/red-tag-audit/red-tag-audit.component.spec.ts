import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedTagAuditComponent } from './red-tag-audit.component';

describe('RedTagAuditComponent', () => {
  let component: RedTagAuditComponent;
  let fixture: ComponentFixture<RedTagAuditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedTagAuditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedTagAuditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
