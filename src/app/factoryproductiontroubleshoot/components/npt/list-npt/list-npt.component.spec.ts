import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNptComponent } from './list-npt.component';

describe('ListNptComponent', () => {
  let component: ListNptComponent;
  let fixture: ComponentFixture<ListNptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListNptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListNptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
