import {Component, Input, inject} from '@angular/core'
import {ShopItem, ShopService} from '../../../../../core/services/shop.service'

@Component({
  selector: 'app-move-wishlist-btn',
  templateUrl: './move-wishlist-btn.component.html',
  styleUrls: ['./move-wishlist-btn.component.scss'],
})
export class MoveWishlistBtnComponent {
  @Input({required: true}) item!: ShopItem
  shop = inject(ShopService)
}
