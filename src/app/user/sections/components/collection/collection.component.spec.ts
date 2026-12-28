import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionSection } from './collection.component';

describe('CollectionSection', () => {
  let component: CollectionSection;
  let fixture: ComponentFixture<CollectionSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CollectionSection ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollectionSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
