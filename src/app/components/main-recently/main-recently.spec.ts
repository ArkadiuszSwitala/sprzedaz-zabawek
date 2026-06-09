import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainRecently } from './main-recently';

describe('MainRecently', () => {
  let component: MainRecently;
  let fixture: ComponentFixture<MainRecently>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainRecently],
    }).compileComponents();

    fixture = TestBed.createComponent(MainRecently);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
