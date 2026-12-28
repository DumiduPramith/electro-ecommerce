import {Component, Input, inject} from '@angular/core'
import {ShopItem, ShopService} from '../../../core/services/shop.service'
import {CardItemInterface} from '../../shared.interface'

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input({required: true}) product_data!: CardItemInterface
  shop = inject(ShopService)

  hover = false

  get item(): ShopItem {
    return {
      id: this.product_data.product_id,
      name: this.product_data.product_name,
      image: this.product_data.product_img,
      price: this.product_data.product_price,
      options: {},
    }
  }
}
