import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewUserMappedComponent } from './view-user-mapped.component';

describe('ViewUserMappedComponent', () => {
  let component: ViewUserMappedComponent;
  let fixture: ComponentFixture<ViewUserMappedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewUserMappedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewUserMappedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
