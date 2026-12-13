import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbCard } from './ab-card';

describe('AbCard', () => {
  let component: AbCard;
  let fixture: ComponentFixture<AbCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AbCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
