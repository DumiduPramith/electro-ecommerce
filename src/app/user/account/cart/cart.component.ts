import {Component, inject} from '@angular/core'
import {ShopItem, ShopService, itemKey} from '../../core/services/shop.service'

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  shop = inject(ShopService)

  trackItem(_: number, item: ShopItem) {
    return itemKey(item)
  }
}
