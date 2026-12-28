import {Component, inject} from '@angular/core'
import {ShopService} from '../../core/services/shop.service'

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss'],
})
export class WishlistComponent {
  shop = inject(ShopService)
}
