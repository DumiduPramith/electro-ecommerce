import {Component, Input, inject} from '@angular/core'
import {
  CartItem,
  MAX_QTY,
  ShopService,
} from '../../../../../core/services/shop.service'

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.component.html',
  styleUrls: ['./item-card.component.scss'],
})
export class ItemCardComponent {
  @Input({required: true}) item!: CartItem
  shop = inject(ShopService)
  maxQty = MAX_QTY

  setQty(input: HTMLInputElement) {
    input.value = String(this.shop.setQty(this.item, input.valueAsNumber))
  }
}
