import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdcardDistributorComponent } from './idcard-distributor.component';

describe('IdcardDistributorComponent', () => {
  let component: IdcardDistributorComponent;
  let fixture: ComponentFixture<IdcardDistributorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdcardDistributorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdcardDistributorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
