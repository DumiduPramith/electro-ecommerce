import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotDealsSection } from './hot-deals.component';

describe('HotDealsSection', () => {
  let component: HotDealsSection;
  let fixture: ComponentFixture<HotDealsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HotDealsSection ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HotDealsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
