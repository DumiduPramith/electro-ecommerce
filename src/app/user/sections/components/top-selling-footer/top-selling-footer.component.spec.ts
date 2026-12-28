import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopSellingFooterSection } from './top-selling-footer.component';

describe('TopSellingFooterSection', () => {
  let component: TopSellingFooterSection;
  let fixture: ComponentFixture<TopSellingFooterSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopSellingFooterSection ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopSellingFooterSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
