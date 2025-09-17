import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetupVendorAccount } from './setup-vendor-account';

describe('SetupVendorAccount', () => {
  let component: SetupVendorAccount;
  let fixture: ComponentFixture<SetupVendorAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetupVendorAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetupVendorAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
