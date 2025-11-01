import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditingPageComponent } from './auditing-page.component';

describe('AuditingPageComponent', () => {
  let component: AuditingPageComponent;
  let fixture: ComponentFixture<AuditingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuditingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
