import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleOffer } from './single-offer';

describe('SingleOffer', () => {
  let component: SingleOffer;
  let fixture: ComponentFixture<SingleOffer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleOffer],
    }).compileComponents();

    fixture = TestBed.createComponent(SingleOffer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
