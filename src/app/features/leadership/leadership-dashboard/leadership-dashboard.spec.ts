import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadershipDashboard } from './leadership-dashboard';

describe('LeadershipDashboard', () => {
  let component: LeadershipDashboard;
  let fixture: ComponentFixture<LeadershipDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadershipDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeadershipDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
