import {Component, Input, inject} from '@angular/core'
import {ShopItem, ShopService} from '../../../../core/services/shop.service'

@Component({
  selector: 'app-add-cart',
  templateUrl: './add-cart.component.html',
  styleUrls: ['./add-cart.component.scss'],
})
export class AddCartComponent {
  @Input({required: true}) item!: ShopItem
  @Input() qty = 1
  private shop = inject(ShopService)
  added = false

  add() {
    this.shop.addToCart(this.item, this.qty)
    this.added = true
    setTimeout(() => (this.added = false), 1500)
  }
}
