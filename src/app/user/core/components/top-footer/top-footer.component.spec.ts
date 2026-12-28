import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';
import { RouterTestingModule } from '@angular/router/testing';
import { headerReducer } from '../../store/reducers/core.reducer';
import { LimiterPipe } from '../../pipes/footer/limiter.pipe';

import { TopFooterComponent } from './top-footer.component';

describe('TopFooterComponent', () => {
  let component: TopFooterComponent;
  let fixture: ComponentFixture<TopFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot({ 'top-header': headerReducer }),
        RouterTestingModule,
      ],
      declarations: [ TopFooterComponent, LimiterPipe ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
