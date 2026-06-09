import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentlyItemList } from './item-list';

describe('RecentlyItemList', () => {
  let component: RecentlyItemList;
  let fixture: ComponentFixture<RecentlyItemList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentlyItemList],
    }).compileComponents();

    fixture = TestBed.createComponent(RecentlyItemList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
