import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptionThumb } from './option-thumb';

describe('OptionThumb', () => {
  let component: OptionThumb;
  let fixture: ComponentFixture<OptionThumb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptionThumb],
    }).compileComponents();

    fixture = TestBed.createComponent(OptionThumb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
