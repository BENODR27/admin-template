import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryCategoryComponent } from './library-category.component';

describe('LibraryCategoryComponent', () => {
  let component: LibraryCategoryComponent;
  let fixture: ComponentFixture<LibraryCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
