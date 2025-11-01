import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAuditPageComponent } from './view-audit-page.component';

describe('ViewAuditPageComponent', () => {
  let component: ViewAuditPageComponent;
  let fixture: ComponentFixture<ViewAuditPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAuditPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAuditPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
