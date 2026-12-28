import {CommonModule} from '@angular/common'
import {Component, OnDestroy, OnInit} from '@angular/core'
import {ActivatedRoute, Router} from '@angular/router'
import {Subscription, switchMap} from 'rxjs'
import {SharedModule} from '../../shared.module'
import {ProductInterface} from './model'
import {ProductService} from './services/product.service'

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit, OnDestroy {
  private productDetailsSubscription = Subscription.EMPTY

  constructor(
    private fetchProductDetails: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  selectedTab = 3

  productData?: ProductInterface

  ngOnInit(): void {
    this.productDetailsSubscription = this.route.paramMap
      .pipe(
        switchMap((params) =>
          this.fetchProductDetails.fetchDetails(Number(params.get('id')))
        )
      )
      .subscribe((data) => {
        if (data) {
          this.productData = data
        } else {
          this.router.navigate(['/'])
        }
      })
  }

  ngOnDestroy() {
    this.productDetailsSubscription.unsubscribe()
  }

  setTab(id: number) {
    this.selectedTab = id
  }
}
