import {Component, Input, OnInit, inject} from '@angular/core'
import {ProductDetails} from '../../interfaces/productDetails.interface'
import {
  MAX_QTY,
  ShopItem,
  ShopService,
} from '../../../core/services/shop.service'

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss'],
})
export class ProductDetailsComponent implements OnInit {
  @Input({required: true}) product!: ProductDetails
  shop = inject(ShopService)

  qty = 1
  maxQty = MAX_QTY
  options: {[name: string]: string} = {}

  ngOnInit(): void {
    for (const [name, values] of Object.entries(
      this.product.productOptions ?? {}
    )) {
      this.options[name] = Object.values(values)[0]
    }
  }

  get item(): ShopItem {
    return {
      id: this.product.productId,
      name: this.product.productName,
      image: this.product.productImage,
      price: this.product.productPrice,
      options: {...this.options},
    }
  }
}
