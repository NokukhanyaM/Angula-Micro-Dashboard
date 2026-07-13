import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableBalance } from './available-balance';

describe('AvailableBalance', () => {
  let component: AvailableBalance;
  let fixture: ComponentFixture<AvailableBalance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableBalance],
    }).compileComponents();

    fixture = TestBed.createComponent(AvailableBalance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
